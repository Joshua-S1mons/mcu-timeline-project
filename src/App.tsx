import data from './data/mcu-timeline.json'
import type { Universe } from './types'
import TitleCard from './components/TitleCard'

const universes = data.universes as Universe[]
const firstSlot = universes[0].timeline[0]

export default function App() {
  return (
    <main className="p-8">
      <TitleCard title={firstSlot.titles[0]} number={1} when={firstSlot.when} />
    </main>
  )
}
