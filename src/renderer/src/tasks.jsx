export const initialTasks = [
  { id: '1', title: 'Get a frontend job', parentId: null, done: false },
  { id: '2', title: 'Applications sent', parentId: '1', done: false },
  { id: '3', title: 'Update CV', parentId: '1', done: true },
  { id: '4', title: 'Portfolio', parentId: '1', done: true },
  { id: '5', title: 'Make repo public', parentId: '4', done: false },
  { id: '6', title: 'Learn Spanish', parentId: null, done: false }
]

function TaskTree({ tasks, parentId = null, depth = 0 }) {
  const children = tasks.filter((t) => t.parentId === parentId)

  return (
    <ul>
      {children.map((task) => (
        <li key={task.id} style={{ paddingLeft: depth * 20 }}>
          <span className={task.done ? 'line-through text-gray-400' : ''}>
            {task.title}
          </span>
          <TaskTree tasks={tasks} parentId={task.id} depth={depth + 1} />
        </li>
      ))}
    </ul>
  )
}

export default TaskTree