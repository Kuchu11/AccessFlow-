import { Link, Outlet } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import '../styles/demo-navigation.css'

function DemoNavigation() {
  return (
    <div className="demo-environment">
      <nav
        className="demo-navigation"
        aria-label="Navegação da demonstração"
      >
        <Link
          to="/apresentacao"
          className="demo-navigation-back"
        >
          <ArrowLeft size={18} />
          <span>Voltar à apresentação</span>
        </Link>

        <span className="demo-navigation-label">
          AccessFlow · Demo
        </span>
      </nav>

      <Outlet />
    </div>
  )
}

export default DemoNavigation