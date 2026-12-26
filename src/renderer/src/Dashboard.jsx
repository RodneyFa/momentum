
import {getProgress} from "./progress.js"
import counterIcon from "./assets/counterIcon.ico"

function Dashboard({tasks, starredId, onOpenCounter}) {

    const goals = tasks.filter(task => task.parentId === null)
    const leafTasks = tasks.filter(task => !tasks.some((t) => t.parentId === task.id))
    const total = leafTasks.length
    const done = leafTasks.filter(task => task.done).length

    return (
            <div>
                {/* Progress line */}
                <p className="mb-2 text-xs font-medium tracking-wide text-stone-500">
                {done} of {total} tasks completed
                </p>

                {/* Focus when starred */}
                {starredId ? (
                <div className="rounded-xl bg-white p-4 border border-[#D4AF37]/30 shadow-md mb-3">
                    <p className="font-semibold text-stone-700">
                    {tasks.find((t) => t.id === starredId)?.title}

                    {/* Counter Icon */}
                    <button
                    className="transition hover:translate-x-[0.5px] 
                    hover:-translate-y-[0.5px] hover:shadow-2xl"
                    onClick={() => onOpenCounter()}>
                        <img src={counterIcon} alt="Counter Icon" className="w-6 h-6 inline-block ml-2" />
                    </button>
                    </p>
                    <p className="text-4xl font-semibold
                    bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)]
                    bg-clip-text text-transparent">
                    {getProgress(tasks, starredId)}%
                    </p>
                </div>
                ) : (
                <div className="grid grid-cols-2 gap-2 mb-3">
                    {goals.map((g) => (
                    <div key={g.id} className="rounded-xl bg-white p-2.5 border border-[#D4AF37]/30 shadow-md">
                        <p className="text-sm font-semibold text-stone-700 truncate">{g.title}</p>
                        <p className="text-xl font-semibold
                        bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)]
                        bg-clip-text text-transparent">
                        {getProgress(tasks, g.id)}%
                        </p>
                    </div>
                    ))}
                </div>
                )}
            </div>
            )
    }
    

export default Dashboard