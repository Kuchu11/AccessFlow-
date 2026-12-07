import { NavLink } from 'react-router-dom'
import { CreditCard, Clock, Zap, UserRound } from 'lucide-react'

const navigation = [
  { path: '/', label: 'Carteira', icon: CreditCard },
  { path: '/viagens', label: 'Viagens', icon: Clock },
  { path: '/recarga', label: 'Recarga', icon: Zap },
  { path: '/perfil', label: 'Perfil', icon: UserRound }
]

function BottomNavigation() {
  return (
    <nav className="bottom-navigation" aria-label="Menu principal">
      {navigation.map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end
          className={({ isActive }) =>
            `navigation-item ${isActive ? 'active' : ''}`
          }
        >
          <Icon size={23} strokeWidth={1.8} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNavigation