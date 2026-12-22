import TaskTree from './TaskTree'
import { initialTasks } from './tasks'
import { useState } from 'react'

function App() {
  const [tasks, setTasks] = useState(initialTasks)

  function toggleDone(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
     <div className="p-6">
      <h1 className="text-3xl font-bold text-purple-500">Momentum</h1>
      <TaskTree tasks={tasks} onToggle={toggleDone} />
    </div>
  )
}

export default App
