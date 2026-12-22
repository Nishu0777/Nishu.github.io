import test from 'node:test'
import assert from 'node:assert/strict'
import { Chess } from 'chess.js'
import { bestMove } from '../src/bot.js'

test('takes a mate in one', () => {
  const g = new Chess('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1')
  assert.equal(bestMove(g).san, 'Ra8#')
})
test('takes a free queen', () => {
  const g = new Chess('4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1')
  assert.equal(bestMove(g).to, 'd5')
})
