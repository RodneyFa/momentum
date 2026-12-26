import TaskTree from './TaskTree'
import { initialTasks } from './tasks'
import { useState,useEffect } from 'react'
import Dashboard from './Dashboard'
import Counter from './Counter'

function App() {

  // State for tasks, starred task, and current page
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('momentum-tasks')
    return saved ? JSON.parse(saved) : initialTasks
  })

  const [starredId, setStarredId] = useState((null))
  const [page, setPage] = useState('dashboard')

  // Toggle the starred task
  function toggleStar(id) {
    setStarredId(starredId === id ? null : id)
  }

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('momentum-tasks', JSON.stringify(tasks))
  }, [tasks])
  
  // Toggle the done status of a task
  function toggleDone(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  // Add a new task, either as a main task or a subtask
  function addTask(title, parentId = null) {
    const newTask = {
      id: crypto.randomUUID(), title, parentId,count: 0, done: false}
      setTasks([...tasks, newTask])
  }

  /* Move a task to a new parent, ensuring 
     it doesn't become its own ancestor */

  function moveTask(id, newParentId) {
  // stop a task being dropped into itself or its own subtasks
  let p = newParentId
  while (p) {
    if (p === id) return
    p = tasks.find((t) => t.id === p)?.parentId
  }
  setTasks(tasks.map((t) => (t.id === id ? { ...t, parentId: newParentId } : t)))
}

  //Saving the marks to localStorage
  function onSaveMarks(marks,starredId) {
    
    const updatedTasks = tasks.map((task) => {
      if (task.id === starredId) {
       return { ...task, taskMarks: [...(task.taskMarks ?? []), ...marks] }
      }
      console.log("Failure")
      return task
    })
    setTasks(updatedTasks)
    console.log(updatedTasks)
  }

  //Opening Counter in Dashboard
  function onOpenCounter() {
    setPage('counter')
  }

  function backToDash(){
    setPage('dashboard')
  }


 return (
  <div className="p-3">

     {page === 'counter' ? (
            <Counter onSaveMarks={onSaveMarks} 
                      starredId={starredId}
                      backToDash ={backToDash} />
          ) : (
            <>
          <div className="flex gap-2 mb-3">
          <button onClick={() => setPage('dashboard')}
            className="flex-1 px-3 py-1 text-sm font-semibold rounded shadow-inner
              bg-gradient-to-b from-white to-[#FBF5E6] text-[#D4AF37]">
            Dashboard
          </button>
          <button onClick={() => setPage('tasks')}
            className="flex-1 px-3 py-1 text-sm font-semibold rounded shadow-inner
              bg-gradient-to-b from-white to-[#FBF5E6] text-[#D4AF37]">
            Tasks
          </button>
        </div>

        <h1 className="text-2xl font-semibold tracking-wide mb-3
          bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)]
          bg-clip-text text-transparent">
          Momentum
        </h1>
       </>
     )}
   

    {page === 'dashboard' && (
      <Dashboard tasks={tasks} starredId={starredId} onOpenCounter={onOpenCounter} />
    )}
    
    {page === 'tasks' &&  (
      <>
        <input
          className="w-full border-2 border-[#D4AF37] rounded-lg px-2 py-1.5 mb-2 text-sm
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
          className="border-2 border-dashed rounded p-1.5 mb-2 text-xs text-gray-400"
        >
          Drop here to make a main task
        </div>

      <TaskTree
          tasks={tasks} onToggle={toggleDone}
          onAdd={addTask} onMove={moveTask}
          starredId={starredId} onStar={toggleStar}
          counter={<Counter onSaveMarks={onSaveMarks} starredId={starredId} />}
        />
      </>
      )}
  </div>
  )
}


export default App
