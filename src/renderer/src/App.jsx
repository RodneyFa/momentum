import TaskTree from './TaskTree'
import { initialTasks } from './tasks'
import { useState,useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('momentum-tasks')
    return saved ? JSON.parse(saved) : initialTasks
  })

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

  return (
     <div className="p-6">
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
      <TaskTree tasks={tasks} onToggle={toggleDone} onAdd={addTask} />
    </div>
  )
}

export default App
