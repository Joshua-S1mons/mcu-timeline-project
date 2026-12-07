import type { Title } from '../types'

const tags = {
  movie: 'FILM',
  series: 'SHOW',
  special: 'SPECIAL',
  'one-shot': 'ONE-SHOT',
}

type Props = {
  title: Title
  number: number
  when: string
}

export default function TitleCard({ title, number, when }: Props) {
  return (
    <article className="w-40">
      <div
        aria-hidden="true"
        className="relative aspect-[2/3] rounded border-2 border-gold bg-gray-900"
      >
        <span className="absolute top-2 left-2 bg-black/80 px-1.5 py-0.5 text-xs font-bold">
          {tags[title.type]}
        </span>
        <span className="absolute right-2 bottom-2 text-xs font-bold">
          {String(number).padStart(2, '0')}
        </span>
      </div>
      <h2 className="mt-2 font-bold uppercase">{title.title}</h2>
      <p className="text-sm text-gray-400">{when}</p>
    </article>
  )
}
