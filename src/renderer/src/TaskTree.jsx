function TaskTree({ tasks,onToggle, parentId = null, depth = 0 }) {
  const children = tasks.filter((t) => t.parentId === parentId)

  return (
    <ul>
      {children.map((task) => (
        <li key={task.id} style={{ paddingLeft: depth * 20 }}>
          <span 
            onClick={() => onToggle(task.id)}
            className={`cursor-pointer ${task.done ? 'line-through text-gray-400' : ''}`}>
            {task.title}
          </span>
          <TaskTree tasks={tasks} onToggle={onToggle} parentId={task.id} depth={depth + 1} />
        </li>
      ))}
    </ul>
  )
}

export default TaskTree