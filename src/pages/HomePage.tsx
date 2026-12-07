import { NavLink } from 'react-router'
import { universes } from '../data'

export default function HomePage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Pick a universe</h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        {universes.map((u) => (
          <li key={u.id}>
            <NavLink
              to={`/universe/${u.id}`}
              className="block rounded border-2 border-gold p-4 hover:bg-gray-900"
            >
              <span className="block font-bold">{u.name}</span>
              <span className="text-sm text-gray-400">{u.description}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </>
  )
}
