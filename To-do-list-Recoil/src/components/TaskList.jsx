import { useRecoilValue, useSetRecoilState } from 'recoil'
import { tasksState } from '../atoms/tasksAtom'
import { filteredTasksState } from '../selectors/tasksSelector'

export default function TaskList() {
  const tasks = useRecoilValue(filteredTasksState)
  const setTasks = useSetRecoilState(tasksState)

  const toggleTask = (id) => {
    setTasks(old =>
      old.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const removeTask = (id) => {
    setTasks(old => old.filter(task => task.id !== id))
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id} className="task-item">
          <span className={task.completed ? 'done' : ''}>
            {task.text}
          </span>

          <div className="buttons">
            <button onClick={() => toggleTask(task.id)}>
              {task.completed ? 'Desfazer' : 'Concluir'}
            </button>
            <button className="remove" onClick={() => removeTask(task.id)}>
              Remover
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}