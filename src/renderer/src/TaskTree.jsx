
import { getProgress } from './progress.js'
import React, { useState } from 'react'



function TaskTree({ tasks,onToggle,onAdd,onStar,starredId, onMove, parentId = null, depth = 0 }) {
  const [addingTo, setAddingTo] = useState(null)
  const children = tasks.filter((t) => t.parentId === parentId)

  return (
    <ul>
      {children.map((task) => (
        <li key={task.id} style={{ paddingLeft: depth * 20 }}>

              <span
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onMove(e.dataTransfer.getData('text/plain'), task.id)
              }}
              onClick={() => onToggle(task.id)}
              className={`cursor-pointer ${task.done ? 'line-through text-gray-400' : ''}`}
            >
              {task.title}
            </span>

          {tasks.some((t) => t.parentId === task.id) && (
            <span className="ml-2 text-xs text-purple-500">
              ({getProgress(tasks, task.id)}%)
            </span>
          )}

          <button onClick={() => onStar(task.id)} className="ml-2 text-gray-400 hover:text-purple-500">
            {starredId === task.id ? '★' : '☆'}
          </button>

          <button
            onClick={() => setAddingTo(task.id)}
            className="ml-2 text-gray-400 hover:text-purple-500"
            >
            +
          </button>

          {addingTo === task.id && (
            <input
              autoFocus
              className="block border rounded px-2 py-1 my-1 ml-5"
              placeholder="Subtask, then Enter"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  onAdd(e.target.value.trim(), task.id)
                  setAddingTo(null)
                }
               if (e.key === 'Escape') setAddingTo(null)
              }}
              onBlur={() => setAddingTo(null)}
            />
          )}

          <TaskTree
            tasks={tasks}
            onToggle={onToggle}
            onAdd={onAdd}
            onStar={onStar}
            starredId={starredId}
            onMove={onMove}
            parentId={task.id}
            depth={depth + 1}
          />
        </li>
      ))}
    </ul>
  )
}

export default TaskTree