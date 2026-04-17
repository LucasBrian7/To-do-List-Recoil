import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import Filter from './components/Filter'
import './App.css'

export default function App() {
  return (
    <div className="container">
      <h1>📝 To-do List</h1>
      <TaskInput />
      <Filter />
      <TaskList />
    </div>
  )
}