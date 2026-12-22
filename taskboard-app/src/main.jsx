import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { COLUMNS, autoTags, move, doneThisWeek } from './logic.js'
import './style.css'

const KEY = 'taskboard-v1'
const make = (title, status = 'todo') => ({ id: crypto.randomUUID(), title, status, doneAt: null })
const samples = () => [make('Write README for the project'), make('Fix login error', 'doing'), make('Deploy pipeline to Azure')]

function load() {
  try { const t = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(t)) return t } catch {}
  return samples()
}

function App() {
  const [tasks, setTasks] = useState(load)
  const [title, setTitle] = useState('')
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(tasks)) } catch {} }, [tasks])

  const add = e => {
    e.preventDefault()
    if (!title.trim()) return
    setTasks([...tasks, make(title.trim())])
    setTitle('')
  }
  const shift = (id, status) => setTasks(ts => move(ts, id, status))
  const done = tasks.filter(t => t.status === 'done').length

  return (
    <main>
      <a href="../">← Portfolio</a>
      <h1>Taskboard</h1>
      <p className="note">Your tasks stay in this browser.</p>
      <form onSubmit={add}>
        <input aria-label="New task" placeholder="Try: fix the deploy bug" value={title} onChange={e => setTitle(e.target.value)} />
        <button>Add task</button>
      </form>
      <p className="stats"><b>{tasks.length - done}</b> open · <b>{done}</b> done · <b>{doneThisWeek(tasks)}</b> finished in the last 7 days</p>
      <progress aria-label="Share of tasks done" max={tasks.length || 1} value={done} />
      <div className="board">
        {COLUMNS.map(([key, name], i) => (
          <section key={key} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); shift(e.dataTransfer.getData('text/plain'), key) }}>
            <h2>{name}</h2>
            {tasks.filter(t => t.status === key).map(t => (
              <article key={t.id} draggable onDragStart={e => e.dataTransfer.setData('text/plain', t.id)}>
                <p>{t.title}</p>
                <div className="tags">{autoTags(t.title).map(g => <span key={g}>{g}</span>)}</div>
                <div className="acts">
                  <button aria-label={`Move ${t.title} left`} disabled={i === 0} onClick={() => shift(t.id, COLUMNS[i - 1][0])}>←</button>
                  <button aria-label={`Move ${t.title} right`} disabled={i === 2} onClick={() => shift(t.id, COLUMNS[i + 1][0])}>→</button>
                  <button aria-label={`Delete ${t.title}`} onClick={() => setTasks(tasks.filter(x => x.id !== t.id))}>Delete</button>
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
