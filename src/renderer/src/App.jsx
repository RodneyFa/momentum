import TaskTree from './TaskTree'
import { initialTasks } from './tasks'
import { useState,useEffect } from 'react'
import Dashboard from './Dashboard'
import Counter from './Counter'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('momentum-tasks')
    return saved ? JSON.parse(saved) : initialTasks
  })

  const [starredId, setStarredId] = useState((null))
  const [page, setPage] = useState('dashboard')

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
      id: crypto.randomUUID(), title, parentId,count: 0, done: false}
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
      <div className="flex gap-2 mb-6">
          <button onClick={() => setPage('dashboard')} 
            className=" px-4 py-2  shadow-inner bg-gradient-to-b from-white to-[#FBF5E6]
            text-[#D4AF37] rounded hover:bg-[#B5AF39]
             border-[#D4AF37] font-semibold"
            >
          Dashboard
          </button>
          <button onClick={() => setPage('tasks')} 
            className=" px-4 py-2  shadow-inner bg-gradient-to-b from-white to-[#FBF5E6]
            text-[#D4AF37] rounded hover:bg-[#B5AF39]
            font-semibold"
            >
            Tasks
          </button>
        </div>
       <h1 className="text-4xl font-semibold tracking-wide mb-6
          bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)]
          bg-clip-text text-transparent">
          Momentum
        </h1>
     
     {page === 'dashboard' ?
      <>
      <Dashboard tasks={tasks} starredId={starredId}
      />
      </>
       :
      <>
      <input
        className="border-2 border-[#D4AF37] rounded-lg px-3 py-2 my-4 w-64
        focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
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
      starredId={starredId} onStar={toggleStar}
      counter={<Counter/>}
      />
      </>
      }
    </div>
  )
}

export default App
