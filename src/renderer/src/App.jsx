import TaskTree from './TaskTree'
import { initialTasks } from './tasks'
import { useState,useEffect } from 'react'
import Dashboard from './Dashboard'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('momentum-tasks')
    return saved ? JSON.parse(saved) : initialTasks
  })

  const [starredId, setStarredId] = useState((null))

  function toggleStar(id) {
    setStarredId(starredId === id ? null : id)
  }

  useEffect(() => {
    localStorage.setItem('momentum-tasks', JSON.stringify(tasks))
  }, [tasks])
  function toggleDone(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function addTask(title, parentId = null) {
    const newTask = {
      id: crypto.randomUUID(), title, parentId, done: false}
      setTasks([...tasks, newTask])
  }

  function moveTask(id, newParentId) {
  // stop a task being dropped into itself or its own subtasks
  let p = newParentId
  while (p) {
    if (p === id) return
    p = tasks.find((t) => t.id === p)?.parentId
  }
  setTasks(tasks.map((t) => (t.id === id ? { ...t, parentId: newParentId } : t)))
}

  return (
    
     <div className="p-6">
      <Dashboard tasks={tasks}
     />
      <h1 className="text-3xl font-bold text-purple-500">Momentum</h1>

      <input
        className="border rounded px-2 py-1 my-4 w-64"
        placeholder="New Task, then Enter"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && e.target.value.trim()) {
            addTask(e.target.value.trim())
            e.target.value = ''
          }
        }}
      />
      
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => moveTask(e.dataTransfer.getData('text/plain'), null)}
        className="border-2 border-dashed rounded p-2 mb-2 text-sm text-gray-400"
      >
        Drop here to make a main task
      </div>

      <TaskTree 
      tasks={tasks} onToggle={toggleDone} 
      onAdd={addTask} onMove={moveTask} 
      starredId={starredId} onStar={toggleStar}/>
    </div>
  )
}

export default App
