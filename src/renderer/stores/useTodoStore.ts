import { create } from 'zustand'

interface Todo {
  id: string; title: string; completed: boolean
  dueDate: string | null; sortOrder: number; createdAt: string
}

interface TodoStore {
  todos: Todo[]
  loadTodos: () => Promise<void>
  createTodo: (data: Omit<Todo, 'id' | 'createdAt' | 'sortOrder'>) => Promise<void>
  updateTodo: (data: Todo) => Promise<void>
  deleteTodo: (id: string) => Promise<void>
  toggleTodo: (id: string) => Promise<void>
}

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  loadTodos: async () => {
    const todos = await window.api.todos.list()
    set({ todos })
  },
  createTodo: async (data) => {
    await window.api.todos.create(data)
    get().loadTodos()
  },
  updateTodo: async (data) => {
    await window.api.todos.update(data)
    get().loadTodos()
  },
  deleteTodo: async (id) => {
    await window.api.todos.delete(id)
    get().loadTodos()
  },
  toggleTodo: async (id) => {
    await window.api.todos.toggle(id)
    get().loadTodos()
  }
}))
