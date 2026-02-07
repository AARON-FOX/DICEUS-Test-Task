import { NavLink } from 'react-router-dom'

const navItems = [
  { name: 'Dashboard', path: '/dashboard', id: '1' },
  { name: 'Accounts', path: '/accounts', id: '2' },
  { name: 'Brokers', path: '/brokers', id: '3' },
  { name: 'Submissions', path: '/submissions', id: '4' },
  { name: 'Organizations', path: '/organizations', id: '5' },
  { name: 'Goals & Rules', path: '/goals', id: '6' },
  { name: 'Admin', path: '/admin', id: '7' },
]

export const Navbar = () => {
  return (
    <nav className="px-6 py-4 border-b border-gray-800 bg-[#0f111a] flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="flex gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `
                px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }
              `}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="bg-gray-900 border border-gray-700 rounded-md px-4 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 w-64"
          />
        </div>
        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">
          AR
        </div>
      </div>
    </nav>
  )
}
