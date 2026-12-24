
import {getProgress} from "./progress.js"

function Dashboard({tasks, starredId}) {

    const goals = tasks.filter(task => task.parentId === null)
    const leafTasks = tasks.filter(task => !tasks.some((t) => t.parentId === task.id))
    const total = leafTasks.length
    const done = leafTasks.filter(task => task.done).length

    return (
        <div>
            {/* Progress line */}
            <p className="mb-4 text-sm 
            font-medium tracking-wide 
            text-stone-500">
                {done} of {total} tasks completed
            </p>

            {/* Focus when starred */}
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
                    <div key={g.id} className="rounded-xl 
                        bg-white p-4 border border-[#D4AF37]/30 
                        shadow-md">
                        <p className="font-semibold text-stone-700">
                            {g.title}</p>
                        <p className="text-3xl font-semibold 
                            bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)] 
                            bg-clip-text text-transparent">
                            {getProgress(tasks, g.id)}%</p>
                    </div>
                ))}
            </div>
            </>
            }
        </div>
        
        )
    }
    

export default Dashboard