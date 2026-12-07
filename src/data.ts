import data from './data/mcu-timeline.json'
import type { Universe } from './types'

export const universes = data.universes as Universe[]

export function getUniverse(id: string | undefined) {
  return universes.find((u) => u.id === id)
}
