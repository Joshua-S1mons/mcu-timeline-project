import { useParams } from 'react-router'
import { getUniverse } from '../data'
import Timeline from '../components/Timeline'

export default function UniversePage() {
  const { id } = useParams()
  const universe = getUniverse(id)

  if (!universe) {
    return <h1 className="text-2xl font-bold">Universe not found</h1>
  }

  return (
    <>
      <h1 className="mb-4 text-center text-3xl font-bold">{universe.name}</h1>
      <Timeline universe={universe} />
    </>
  )
}
