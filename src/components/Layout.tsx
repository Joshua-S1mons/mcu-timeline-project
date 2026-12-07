import { NavLink, Outlet } from 'react-router'

export default function Layout() {
  return (
    <>
      <header className="border-b border-gray-800 p-4">
        <NavLink to="/" className="font-bold text-gold">
          MCU Timeline
        </NavLink>
      </header>
      <main className="p-8">
        <Outlet />
      </main>
    </>
  )
}
