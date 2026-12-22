const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 }

// Positive is good for the side to move.
function evaluate(game) {
  let score = 0
  game.board().forEach((row, r) => row.forEach((p, f) => {
    if (!p) return
    const centre = 7 - Math.abs(3.5 - r) - Math.abs(3.5 - f)
    const v = VALUE[p.type] + (p.type === 'k' || p.type === 'r' ? 0 : centre * 5)
    score += p.color === game.turn() ? v : -v
  }))
  return score
}

const order = moves => moves.sort((a, b) => (VALUE[b.captured] ?? 0) - (VALUE[a.captured] ?? 0))

function search(game, depth, alpha, beta) {
  const moves = game.moves({ verbose: true })
  if (!moves.length) return game.isCheck() ? -100000 - depth : 0
  if (game.isDraw()) return 0
  if (depth === 0) return evaluate(game)
  for (const m of order(moves)) {
    game.move(m)
    const score = -search(game, depth - 1, -beta, -alpha)
    game.undo()
    if (score >= beta) return beta
    if (score > alpha) alpha = score
  }
  return alpha
}

export function bestMove(game, depth = 2) {
  let best = null, top = -Infinity
  // Shuffle first so equal moves vary between games.
  for (const m of order(game.moves({ verbose: true }).sort(() => Math.random() - 0.5))) {
    game.move(m)
    const score = -search(game, depth - 1, -Infinity, -top)
    game.undo()
    if (score > top) { top = score; best = m }
  }
  return best
}
