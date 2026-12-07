import data from './data/mcu-timeline.json'
import type { Universe } from './types'
import Timeline from './components/Timeline'

const universes = data.universes as Universe[]

export default function App() {
  return (
    <main className="p-8">
      <h1 className="mb-4 text-center text-3xl font-bold">MCU Timeline</h1>
      <Timeline universe={universes[0]} />
    </main>
  )
}
