
import { getProgress } from './progress.js'
import React, { useState } from 'react'



function TaskTree({ tasks,onToggle,onAdd,onStar,starredId, counter, onMove, parentId = null, depth = 0 }) {
  const [addingTo, setAddingTo] = useState(null)
  const mothers = tasks.filter((t) => t.parentId === parentId)

  return (


    <ul>
      {mothers.map((task) => (
        <li key={task.id} className="text-sm py-0.5" 
        style={{ paddingLeft: depth * 12 }}>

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
              className={`cursor-pointer text-stone-700 ${task.done ? 'line-through text-stone-400' : ''}`}
            >
              {task.title}
            </span>

            {/* Display progress if the task has subtasks */}
          {tasks.some((t) => t.parentId === task.id) && (
            <span className="ml-2 text-xs font-medium text-[#B8892E]">
              ({getProgress(tasks, task.id)}%)
            </span>
          )}

          {/* Star and Add buttons */}
          <button onClick={() => onStar(task.id)} 
          className="ml-1 text-[#D4AF37]/60 
          hover:text-[#D4AF37]">
            {starredId === task.id ? '★' : '☆'}
          </button>

          <button
            onClick={() => setAddingTo(task.id)}
            className="ml-2 text-[#D4AF37]/60 hover:text-[#D4AF37]"
            >
            +
          </button>

          {addingTo === task.id && (
            <input
              autoFocus
              className="block w-full border-2 border-[#D4AF37]
                        rounded-lg px-2 py-1 my-1 text-sm
                        focus:outline-none focus:ring-2 
                        focus:ring-[#D4AF37]/40"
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

          {/* Recursive call to render subtasks */}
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
      {counter}
    </ul>
  )
}

export default TaskTree