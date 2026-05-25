import { useEffect, useState } from 'react'
import { useTodoStore } from '../stores/useTodoStore'
import TodoItem from '../components/todos/TodoItem'

export default function TodoPage() {
  const { todos, loadTodos, createTodo, updateTodo, deleteTodo, toggleTodo } = useTodoStore()
  const [newTitle, setNewTitle] = useState('')

  useEffect(() => { loadTodos() }, [])

  const handleAdd = async () => {
    if (!newTitle.trim()) return
    await createTodo({ title: newTitle.trim(), completed: false, dueDate: null })
    setNewTitle('')
  }

  const activeTodos = todos.filter(t => !t.completed).sort((a, b) => a.sortOrder - b.sortOrder)
  const completedTodos = todos.filter(t => t.completed).sort((a, b) => a.sortOrder - b.sortOrder)

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-kitty">✅ 待办列表</h2>

      {/* Add new todo */}
      <div className="card flex gap-2">
        <input
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleAdd() }}
          placeholder="添加新任务..."
          className="input-kitty flex-1"
        />
        <button onClick={handleAdd} className="btn-kitty px-4">+</button>
      </div>

      {todos.length === 0 && (
        <div className="text-center py-16 opacity-40">
          <div className="text-6xl mb-4">📋</div>
          <p className="font-kitty">没有待办事项，好轻松喵~</p>
        </div>
      )}

      {/* Active todos */}
      <div className="space-y-2">
        {activeTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo}
            onToggle={toggleTodo} onUpdate={updateTodo} onDelete={deleteTodo} />
        ))}
      </div>

      {/* Completed todos */}
      {completedTodos.length > 0 && (
        <>
          <h3 className="text-sm font-kitty opacity-40 mt-4">
            已完成 ({completedTodos.length})
          </h3>
          <div className="space-y-2">
            {completedTodos.map(todo => (
              <TodoItem key={todo.id} todo={todo}
                onToggle={toggleTodo} onUpdate={updateTodo} onDelete={deleteTodo} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
