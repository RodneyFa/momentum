
import {getProgress} from "./progress.js"

function Dashboard({tasks, starredId}) {

    const goals = tasks.filter(task => task.parentId === null)
    const leafTasks = tasks.filter(task => !tasks.some((t) => t.parentId === task.id))
    const total = leafTasks.length
    const done = leafTasks.filter(task => task.done).length

    return (
        <div>
            <p className="mb-3 text-gray-600">
                {done} of {total} tasks completed
            </p>
            {starredId ?
            <>
                <div className="grid grid-cols-2 gap-3 mb-6">
                        <div key={starredId} className="border rounded p-3">
                            <p className="font-medium">{tasks.find(t => t.id === starredId)?.title}</p>
                            <p className="text-2xl text-purple-500">{getProgress(tasks, starredId)}%</p>
                        </div>
                    
                </div>
            </>
            :
            <>
              
            <div className="grid grid-cols-2 gap-3 mb-6">
                {goals.map((g) => (
                    <div key={g.id} className="border rounded p-3">
                        <p className="font-medium">{g.title}</p>
                        <p className="text-2xl text-purple-500">{getProgress(tasks, g.id)}%</p>
                    </div>
                ))}
            </div>
            </>
            }
        </div>
        
        )
    }
    

export default Dashboard