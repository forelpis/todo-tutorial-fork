import { useSyncExternalStore } from "react"

export type Todo = {
  id: string
  text: string
  completed: boolean
}

export type TodoState = {
  todos: Todo[]
  /** 변경할 때마다 바로 저장할지 여부 */
  autoSave: boolean
  /** 화면의 목록이 저장된 목록과 다른지 여부 */
  dirty: boolean
}

const TODOS_KEY = "todos"
const AUTO_SAVE_KEY = "todos:autoSave"

const SERVER_STATE: TodoState = { todos: [], autoSave: true, dirty: false }

const listeners = new Set<() => void>()

// 클라이언트에서 처음 읽을 때 localStorage로부터 채운다
let state: TodoState | null = null

function parseTodos(raw: string | null): Todo[] {
  if (!raw) return []
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) ? (value as Todo[]) : []
  } catch {
    return []
  }
}

function load(): TodoState {
  return {
    todos: parseTodos(localStorage.getItem(TODOS_KEY)),
    autoSave: localStorage.getItem(AUTO_SAVE_KEY) !== "false",
    dirty: false,
  }
}

function getState(): TodoState {
  if (!state) state = load()
  return state
}

function setState(next: TodoState) {
  state = next
  listeners.forEach((listener) => listener())
}

function persist(todos: Todo[]) {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos))
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

// 다른 탭에서 저장한 내용은, 이 탭에 저장하지 않은 변경이 없을 때만 반영
function onStorage(e: StorageEvent) {
  if (e.key !== TODOS_KEY && e.key !== AUTO_SAVE_KEY) return
  const current = getState()
  const loaded = load()
  setState(current.dirty ? { ...current, autoSave: loaded.autoSave } : loaded)
}

export function useTodoState(): TodoState {
  return useSyncExternalStore(subscribe, getState, () => SERVER_STATE)
}

// crypto.randomUUID는 secure context(HTTPS, localhost)에서만 존재한다.
// IP 주소로 HTTP 접속하면 없으므로 대체 id를 만든다.
function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID()
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

/** 목록을 바꾼다. 자동 저장이 켜져 있으면 바로 저장한다. */
function change(update: (todos: Todo[]) => Todo[]) {
  const current = getState()
  const todos = update(current.todos)
  if (current.autoSave) persist(todos)
  setState({ ...current, todos, dirty: !current.autoSave })
}

export function addTodo(text: string) {
  change((todos) => [{ id: createId(), text, completed: false }, ...todos])
}

export function toggleTodo(id: string) {
  change((todos) =>
    todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  )
}

export function deleteTodo(id: string) {
  change((todos) => todos.filter((todo) => todo.id !== id))
}

export function updateTodo(id: string, text: string) {
  change((todos) =>
    todos.map((todo) => (todo.id === id ? { ...todo, text } : todo))
  )
}

export function clearTodos() {
  change(() => [])
}

/** 현재 목록을 저장한다 */
export function saveTodos() {
  const current = getState()
  persist(current.todos)
  setState({ ...current, dirty: false })
}

/** 자동 저장을 켜거나 끈다. 켤 때 저장하지 않은 변경이 있으면 바로 저장한다. */
export function setAutoSave(autoSave: boolean) {
  const current = getState()
  localStorage.setItem(AUTO_SAVE_KEY, String(autoSave))
  if (autoSave && current.dirty) persist(current.todos)
  setState({ ...current, autoSave, dirty: autoSave ? false : current.dirty })
}
