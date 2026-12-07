// One movie or show card: poster, tag, number, title and time.
import { useState } from 'react'
import type { Title } from '../types'

// The words shown in the tag at the top left of the card
const tags = {
  movie: 'FILM',
  series: 'SHOW',
  special: 'SPECIAL',
  'one-shot': 'ONE-SHOT',
}

type Props = {
  title: Title
  number: number // the card's place on the timeline
  when: string // when it happens in the story
}

export default function TitleCard({ title, number, when }: Props) {
  // Becomes true if the poster file is missing, so we hide the broken image
  const [noPoster, setNoPoster] = useState(false)

  return (
    <article className="w-40">
      {/* Poster box. aria-hidden hides it from screen readers,
          because the title below already says what it is. */}
      <div
        aria-hidden="true"
        className="relative aspect-[2/3] overflow-hidden rounded border-2 border-gold bg-gray-900"
      >
        {/* The poster comes from public/posters/<id>.jpg.
            alt="" because it is decoration; the title is the real text. */}
        {!noPoster && (
          <img
            src={`/posters/${title.id}.jpg`}
            alt=""
            loading="lazy"
            onError={() => setNoPoster(true)}
            className="absolute inset-0 size-full object-cover"
          />
        )}

        {/* Tag, like FILM or SHOW. It sits on top of the poster. */}
        <span className="absolute top-2 left-2 bg-black/80 px-1.5 py-0.5 text-xs font-bold">
          {tags[title.type]}
        </span>
        {/* Number. padStart turns 1 into "01". */}
        <span className="absolute right-2 bottom-2 bg-black/80 px-1 text-xs font-bold">
          {String(number).padStart(2, '0')}
        </span>
      </div>

      <h2 className="mt-2 font-bold uppercase">{title.title}</h2>
      <p className="text-sm text-gray-400">{when}</p>
    </article>
  )
}
