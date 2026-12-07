import type { Slot } from '../types'
import TitleCard from './TitleCard'

type Props = {
  slot: Slot
  start: number
}

export default function TimelineSlot({ slot, start }: Props) {
  return (
    <li className="flex flex-col items-center">
      <div aria-hidden="true" className="h-8 w-0.5 bg-gold" />
      <div aria-hidden="true" className="size-3 rounded-full bg-gold" />
      <ul className="flex justify-center">
        {slot.titles.map((title, i) => (
          <li key={title.id} className="relative px-4 pt-6">
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 left-0 h-0.5 bg-gold first:left-1/2"
            />
            <span
              aria-hidden="true"
              className="absolute top-0 left-1/2 h-6 w-0.5 bg-gold"
            />
            <TitleCard title={title} number={start + i} when={slot.when} />
          </li>
        ))}
      </ul>
    </li>
  )
}
