import {
  Link,
  NavLink,
  Outlet
} from 'react-router-dom'

import { Nfc, Moon, Sun } from 'lucide-react'
import '../styles/institutional.css'

const operatorNavigation = [
  {
    path: '/operadora',
    label: 'Linhas e validações'
  },
  {
    path: '/operadora/recargas',
    label: 'Recargas e repasse'
  }
]

const managerNavigation = [
  {
    path: '/gestor',
    label: 'Auditoria'
  },
  {
    path: '/gestor/relatorios',
    label: 'Relatórios regulatórios'
  }
]

function InstitutionalLayout({
  role,
  preferences,
  onPreferencesChange
}) {
  const isOperator = role === 'operator'
  const isDark = preferences.theme === 'dark'

  const navigation = isOperator
    ? operatorNavigation
    : managerNavigation

  function toggleTheme() {
    onPreferencesChange(previous => ({
      ...previous,
      theme: previous.theme === 'dark'
        ? 'light'
        : 'dark'
    }))
  }

  return (
    <div className="institutional-layout">
      <header className="institutional-header">
        <Link
          to="/"
          className="institutional-brand"
          aria-label="AccessFlow - Voltar para carteira"
        >
          <span className="institutional-logo">
            <Nfc size={23} />
          </span>

          <strong>AccessFlow</strong>

          <span className="institutional-brand-description">
            Painel de acompanhamento
          </span>
        </Link>

        <nav
          className="institutional-roles"
          aria-label="Painéis institucionais"
        >
          <NavLink
            to="/operadora"
            className={({ isActive }) =>
              isActive ? 'selected' : ''
            }
          >
            Operadora
          </NavLink>

          <NavLink
            to="/gestor"
            className={({ isActive }) =>
              isActive ? 'selected' : ''
            }
          >
            Órgão gestor
          </NavLink>
        </nav>

        <button
          className="institutional-theme"
          onClick={toggleTheme}
          aria-label="Alternar modo noturno"
          aria-pressed={isDark}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}

          <span>
            {isDark ? 'Modo claro' : 'Modo noturno'}
          </span>
        </button>

        <div className="institutional-user">
          <div className="institutional-avatar">
            {isOperator ? 'RM' : 'FL'}
          </div>

          <div>
            <strong>
              {isOperator ? 'Roberto Mendes' : 'Fernanda Lima'}
            </strong>

            <span>
              {isOperator
                ? 'Operadora A'
                : 'Órgão gestor de mobilidade'}
            </span>
          </div>
        </div>
      </header>

      <div className="institutional-body">
        <aside className="institutional-sidebar">
          <nav aria-label="Menu institucional">
            {navigation.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `institutional-nav-item ${
                    isActive ? 'selected' : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <p>
            Somente leitura: o painel acompanha o sistema,
            mas não cadastra, bloqueia nem credita usuários.
            Dados fictícios de exemplo.
          </p>
        </aside>

        <main className="institutional-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default InstitutionalLayout