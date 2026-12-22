import { Chess } from 'chess.js'
import { bestMove } from './bot.js'

const GLYPH = { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' }
const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }
const game = new Chess()
const board = document.getElementById('board')
const status = document.getElementById('status')
let picked = null, timer = null

const cells = []
for (let rank = 8; rank >= 1; rank--) for (let f = 0; f < 8; f++) {
  const sq = 'abcdefgh'[f] + rank
  const b = document.createElement('button')
  b.dataset.sq = sq
  b.className = (rank + f) % 2 ? 'dark' : 'light'
  b.onclick = () => click(sq)
  board.append(b); cells.push(b)
}

function draw() {
  const targets = picked ? game.moves({ square: picked, verbose: true }).map(m => m.to) : []
  const last = game.history({ verbose: true }).at(-1)
  for (const b of cells) {
    const sq = b.dataset.sq, p = game.get(sq)
    b.textContent = p ? GLYPH[p.type] + '\uFE0E' : ''
    b.setAttribute('aria-label', sq + (p ? ` ${p.color === 'w' ? 'white' : 'black'} ${NAME[p.type]}` : ''))
    b.dataset.side = p ? p.color : ''
    b.classList.toggle('picked', sq === picked)
    b.classList.toggle('target', targets.includes(sq))
    b.classList.toggle('last', !!last && (sq === last.from || sq === last.to))
  }
  status.textContent = game.isCheckmate() ? (game.turn() === 'w' ? 'Checkmate. The bot wins.' : 'Checkmate. You win!')
    : game.isDraw() ? 'Draw.'
    : game.turn() === 'w' ? (game.isCheck() ? 'You are in check.' : 'Your move (cyan).')
    : 'Bot is thinking…'
}

function click(sq) {
  if (game.turn() !== 'w' || game.isGameOver()) return
  if (picked && game.moves({ square: picked, verbose: true }).some(m => m.to === sq)) {
    game.move({ from: picked, to: sq, promotion: 'q' })
    picked = null
    draw()
    if (!game.isGameOver()) timer = setTimeout(() => { game.move(bestMove(game)); draw() }, 250)
    return
  }
  picked = game.get(sq)?.color === 'w' ? sq : null
  draw()
}

document.getElementById('new').onclick = () => { clearTimeout(timer); game.reset(); picked = null; draw() }
draw()
