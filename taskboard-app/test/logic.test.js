import test from 'node:test'
import assert from 'node:assert/strict'
import { autoTags, move, doneThisWeek } from '../src/logic.js'

test('tags by whole word', () => {
  assert.deepEqual(autoTags('Fix the deploy pipeline'), ['bug', 'devops'])
  assert.deepEqual(autoTags('Buy a prefix'), [])
})
test('moving to done counts for the week, moving back does not', () => {
  const t = [{ id: '1', status: 'todo', doneAt: null }]
  const done = move(t, '1', 'done', 1000)
  assert.equal(doneThisWeek(done, 2000), 1)
  assert.equal(doneThisWeek(move(done, '1', 'todo'), 2000), 0)
})
