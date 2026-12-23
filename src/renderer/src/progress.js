export function getProgress(tasks,id) {
    const children = tasks.filter((t) => t.parentId === id)
    if (children.length === 0) {
        const task = tasks.find((t) => t.id === id)
        return task.done ? 100 : 0
    }
    const total = children.reduce((sum,c) => sum + getProgress(tasks,c.id),0)
    return Math.round(total / children.length)
}