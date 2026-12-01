const memory = new Map()
const storageKey = key => 'theseus:draft:' + key

export function readDraft(key) {
  if (memory.has(key)) return memory.get(key)
  try {
    const value = JSON.parse(localStorage.getItem(storageKey(key)))
    memory.set(key, value)
    return value
  } catch { return null }
}

export function writeDraft(key, value) {
  memory.set(key, value)
  try {
    if (value === null) localStorage.removeItem(storageKey(key))
    else localStorage.setItem(storageKey(key), JSON.stringify(value))
    return true
  } catch { return false }
}
