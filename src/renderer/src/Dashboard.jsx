
import {getProgress} from "./progress.js"

function Dashboard({tasks}) {

    const goals = tasks.filter(task => task.parentId === null)

    return (
        <div className="grid grid-cols-2 gap-3 mb-6">
            {goals.map((g) => (
                <div key={g.id} className="border rounded p-3">
                    <p className="font-medium">{g.title}</p>
                    <p className="text-2xl text-purple-500">{getProgress(tasks, g.id)}%</p>
                </div>
            ))}
        </div>
    )}
    

export default Dashboard