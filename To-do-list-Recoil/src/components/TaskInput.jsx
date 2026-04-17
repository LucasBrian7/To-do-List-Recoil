import { useState } from 'react'
import { useSetRecoilState } from 'recoil'
import { tasksState } from '../atoms/tasksAtom'

export default function TaskInput() {
  const [input, setInput] = useState('')
  const setTasks = useSetRecoilState(tasksState)

  const addTask = () => {
    if (!input.trim()) return

    setTasks(old => [
      ...old,
      { id: Date.now(), text: input, completed: false }
    ])

    setInput('')
  }

  return (
    <div className="input-container">
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Digite uma tarefa..."
      />
      <button onClick={addTask}>Adicionar</button>
    </div>
  )
}
