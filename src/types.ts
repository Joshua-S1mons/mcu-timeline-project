export type Title = {
  id: string
  title: string
  type: 'movie' | 'series' | 'special' | 'one-shot'
  released: string
  upcoming: boolean
  show: string | null
  universe: string
}

export type Slot = {
  order: number
  when: string
  estimated: boolean
  titles: Title[]
}

export type Universe = {
  id: string
  name: string
  description: string
  timeline: Slot[]
}
