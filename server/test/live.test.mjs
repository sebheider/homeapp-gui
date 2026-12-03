import test from 'node:test';
import assert from 'node:assert/strict';
import { createWebSocketTickets } from '../src/app/live.js';

test('WebSocket tickets are single-use and reject missing or malformed tickets', () => {
  const tickets = createWebSocketTickets();
  const ticket = tickets.issue();
  const url = `/homeapp-gui/ws?token=${ticket}`;

  assert.equal(tickets.consume(url), true);
  assert.equal(tickets.consume(url), false);
  assert.equal(tickets.consume('/homeapp-gui/ws'), false);
  assert.equal(tickets.consume('/homeapp-gui/ws?token=unknown'), false);
  tickets.clear();
});
