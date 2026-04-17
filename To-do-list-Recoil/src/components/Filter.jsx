import { useRecoilState } from 'recoil'
import { filterState } from '../atoms/tasksAtom'

export default function Filter() {
  const [filter, setFilter] = useRecoilState(filterState)

  return (
    <div className="filter">
      <button onClick={() => setFilter('all')}>Todas</button>
      <button onClick={() => setFilter('completed')}>Concluídas</button>
      <button onClick={() => setFilter('pending')}>Pendentes</button>

      <p>Filtro: {filter}</p>
    </div>
  )
}