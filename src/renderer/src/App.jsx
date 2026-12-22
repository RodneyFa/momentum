import Versions from './components/Versions'
import electronLogo from './assets/electron.svg'
import TaskTree from './tasks'
import { initialTasks } from './tasks'

function App() {
  const ipcHandle = () => window.electron.ipcRenderer.send('ping')

  return (
     <div className="p-6">
      <h1 className="text-3xl font-bold text-purple-500">Momentum</h1>
      <TaskTree tasks={initialTasks} />
    </div>
  )
}

export default App
