export const COLUMNS = [['todo','To do'],['doing','In progress'],['done','Done']]

const RULES = {
  bug: ['bug','fix','error','crash','broken'],
  devops: ['deploy','pipeline','docker','kubernetes','terraform','azure','aws'],
  docs: ['doc','docs','readme','write'],
  meeting: ['meet','meeting','call','sync','review'],
}

export function autoTags(title) {
  const words = new Set(title.toLowerCase().match(/[a-z]+/g) ?? [])
  return Object.keys(RULES).filter(tag => RULES[tag].some(w => words.has(w)))
}

export function move(tasks, id, status, now = Date.now()) {
  return tasks.map(t => t.id !== id || t.status === status ? t
    : { ...t, status, doneAt: status === 'done' ? now : null })
}

export function doneThisWeek(tasks, now = Date.now()) {
  return tasks.filter(t => t.doneAt && now - t.doneAt < 7 * 864e5).length
}
