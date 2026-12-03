'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { getAbsoluteInstanceDataDir } = require('@iobroker/adapter-core');

class HomeAppWebExtension {
  constructor(server, webSettings, adapter, instanceSettings, app) {
    this.server = server;
    this.adapter = adapter;
    this.app = app;
    this.namespace = instanceSettings._id.substring('system.adapter.'.length);
    this.adapterName = this.namespace.split('.')[0];
    this.basePath = `/${this.adapterName}/`;
    this.dataDir = getAbsoluteInstanceDataDir(this.namespace);
    this.publicDir = path.resolve(__dirname, '..', 'client', 'dist');
    this.stopped = false;
    this.supportsHotReload = true;
    this.ready = this.start(webSettings);
  }

  waitForReady(onReady) {
    this.ready.then(onReady, (err) => {
      this.adapter.log.error(`HomeApp konnte nicht gestartet werden: ${err.stack || err}`);
      onReady();
    });
  }

  welcomePage() {
    return {
      link: 'homeapp-gui/',
      name: 'HomeApp GUI',
      color: '#7658ff',
      order: 20,
      pro: false,
    };
  }

  publicRoutes() {
    const forwardToExtension = (req, res, next) => {
      const originalUrl = req.url;
      const prefix = `/${this.adapterName}`;
      if (req.url.startsWith(prefix)) req.url = req.url.slice(prefix.length) || '/';
      this.app.router(req, res, (err) => {
        req.url = originalUrl;
        next(err);
      });
    };
    return [
      { path: `${this.basePath}api/webhook`, handler: forwardToExtension },
      { path: `${this.basePath}api/kiosk`, handler: forwardToExtension },
    ];
  }

  async start(webSettings) {
    if (!fs.existsSync(path.join(this.publicDir, 'index.html'))) {
      throw new Error('Frontend nicht gebaut: client/dist/index.html fehlt');
    }

    globalThis[Symbol.for('homeapp.dataDir')] = this.dataDir;
    globalThis[Symbol.for('homeapp.moduleDir')] = path.join(this.dataDir, 'modules');
    globalThis[Symbol.for('homeapp.environment')] = {
      IOBROKER_MODE: 'iobroker',
      IOBROKER_HOST: '127.0.0.1',
      IOBROKER_PORT: String(webSettings.port || 8082),
      IOBROKER_SECURE: String(Boolean(webSettings.secure)),
      IOBROKER_PROTOCOL: 'socketio',
      IOBROKER_VERIFY_SSL: 'false',
    };

    const [{ createContext }, { applyConfig }, { DemoKiosk }, { wireEvents }, { createLivePush, createWebSocketTickets, attachLivePush }, { createApp }, { createAlertFanout }] =
      await Promise.all([
        import('../server/src/app/context.js'),
        import('../server/src/app/apply-config.js'),
        import('../server/src/app/demo-kiosk.js'),
        import('../server/src/app/events.js'),
        import('../server/src/app/live.js'),
        import('../server/src/app/http.js'),
        import('../server/src/app/notifications.js'),
      ]);

    if (this.stopped) return;
    this.ctx = createContext();
    this.live = createLivePush();
    this.webSocketTickets = createWebSocketTickets();
    this.demoKiosk = new DemoKiosk(this.ctx);
    this.alertFanout = createAlertFanout(this.ctx, this.live.broadcast);
    wireEvents(this.ctx, { live: this.live, alertFanout: this.alertFanout, demoKiosk: this.demoKiosk });
    this.ctx.history.start(function* () {
      yield* this.ctx.source.states.entries();
      yield* this.ctx.kiosk.states.entries();
    }.bind(this));

    const app = createApp(this.ctx, {
      authorized: () => true,
      broadcast: this.live.broadcast,
      publicDir: this.publicDir,
      wsToken: () => this.webSocketTickets.issue(),
      basePath: this.basePath,
    });
    this.app.use(app);
    this.detachLivePush = attachLivePush(this.server, this.live, {
      authorized: (req) => this.webSocketTickets.consume(req.url),
      statusPayload: this.ctx.statusPayload,
      onRadarWatch: () => this.ctx.kiosk.watchRadar(this.live.radarWatched()),
      path: `${this.basePath}ws`,
    });

    this.applyConfig = () => {
      if (!this.stopped) applyConfig(this.ctx, { live: this.live, alertFanout: this.alertFanout, demoKiosk: this.demoKiosk });
    };
    this.onDashboard = (dashboard) => this.live.broadcast({ t: 'dashboard', dashboard });
    this.ctx.store.on('change', this.applyConfig);
    this.ctx.store.on('dashboard', this.onDashboard);
    this.applyConfig();
    await this.adapter.setForeignStateAsync(`${this.namespace}.info.extension`, true, true);
    this.adapter.log.info(`HomeApp GUI wird unter ${this.basePath} bereitgestellt`);
  }

  async unload() {
    this.stopped = true;
    this.detachLivePush?.();
    if (this.ctx) {
      this.ctx.store.off('change', this.applyConfig);
      this.ctx.store.off('dashboard', this.onDashboard);
      this.ctx.history.stop();
      this.ctx.homeassistant.stop();
      this.ctx.iobroker.stop();
      this.ctx.demo.stop();
      this.ctx.alerts.stop();
      this.ctx.printer.stop();
      this.ctx.spotify.stop();
      this.ctx.waste.stop();
      this.ctx.ventilation.stop();
      this.ctx.kiosk.stop();
      this.demoKiosk.stop();
    }
    this.webSocketTickets?.clear();
    try {
      await this.adapter.setForeignStateAsync(`${this.namespace}.info.extension`, false, true);
    } catch (err) {
      this.adapter.log.warn(`HomeApp-Status konnte nicht aktualisiert werden: ${err.message}`);
    }
    if (globalThis[Symbol.for('homeapp.dataDir')] === this.dataDir) {
      delete globalThis[Symbol.for('homeapp.dataDir')];
      delete globalThis[Symbol.for('homeapp.moduleDir')];
      delete globalThis[Symbol.for('homeapp.environment')];
    }
  }
}

module.exports = HomeAppWebExtension;
