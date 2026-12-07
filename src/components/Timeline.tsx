import type { Universe } from '../types'
import TimelineSlot from './TimelineSlot'

export default function Timeline({ universe }: { universe: Universe }) {
  let count = 0
  const slots = universe.timeline.map((slot) => {
    const start = count + 1
    count += slot.titles.length
    return { slot, start }
  })

  return (
    <ol className="flex flex-col items-center">
      {slots.map(({ slot, start }) => (
        <TimelineSlot key={slot.order} slot={slot} start={start} />
      ))}
    </ol>
  )
}
