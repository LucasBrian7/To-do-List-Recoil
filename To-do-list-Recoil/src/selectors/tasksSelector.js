import { selector } from 'recoil'
import { tasksState, filterState } from '../atoms/tasksAtom'

export const filteredTasksState = selector({
  key: 'filteredTasksState',
  get: ({ get }) => {
    const tasks = get(tasksState)
    const filter = get(filterState)

    if (filter === 'completed') return tasks.filter(t => t.completed)
    if (filter === 'pending') return tasks.filter(t => !t.completed)

    return tasks
  }
})