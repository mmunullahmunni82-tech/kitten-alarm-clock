import { useState } from 'react'

interface Todo {
  id: string; title: string; completed: boolean
  dueDate: string | null; sortOrder: number; createdAt: string
}

interface Props {
  todo: Todo
  onToggle: (id: string) => void
  onUpdate: (todo: Todo) => void
  onDelete: (id: string) => void
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  const isOverdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date(new Date().toDateString())

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onUpdate({ ...todo, title: editTitle.trim() })
    }
    setEditing(false)
  }

  return (
    <div className={`card flex items-center gap-3 group ${todo.completed ? 'opacity-50' : ''}`}>
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className="w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all cursor-pointer"
        style={{
          borderColor: todo.completed ? 'var(--primary)' : 'rgba(0,0,0,0.2)',
          background: todo.completed ? 'var(--primary)' : 'transparent',
        }}
      >
        {todo.completed && <span className="text-white text-xs">✓</span>}
      </button>

      {/* Title */}
      {editing ? (
        <input
          value={editTitle}
          onChange={e => setEditTitle(e.target.value)}
          onBlur={handleSaveEdit}
          onKeyDown={e => { if (e.key === 'Enter') handleSaveEdit() }}
          className="input-kitty flex-1"
          autoFocus
        />
      ) : (
        <span
          className={`flex-1 font-kitty text-sm cursor-pointer ${todo.completed ? 'line-through' : ''}`}
          onDoubleClick={() => setEditing(true)}
        >
          {todo.title}
        </span>
      )}

      {/* Due date */}
      {todo.dueDate && (
        <span className={`text-xs font-kitty px-2 py-0.5 rounded-full ${
          isOverdue ? 'bg-red-100 text-red-500' : 'bg-white/50 opacity-60'
        }`}>
          {isOverdue ? '⚠️ ' : ''}{todo.dueDate}
        </span>
      )}

      {/* Delete */}
      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 w-6 h-6 rounded-full flex items-center justify-center
                   hover:bg-red-100 text-red-400 transition-all cursor-pointer text-xs"
      >
        ✕
      </button>
    </div>
  )
}
