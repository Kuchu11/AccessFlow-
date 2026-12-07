import { useEffect, useState } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import MobileLayout from './layouts/MobileLayout'
import InstitutionalLayout from './layouts/InstitutionalLayout'

import BoardingAccess from './components/BoardingAccess'

import Wallet from './pages/Wallet'
import TicketPurchase from './pages/TicketPurchase'
import Recharge from './pages/Recharge'
import Payment from './pages/Payment'
import Trips from './pages/Trips'
import Register from './pages/Register'
import Security from './pages/Security'
import Profile from './pages/Profile'
import OperatorDashboard from './pages/OperatorDashboard'
import OperatorRecharges from './pages/OperatorRecharges'

import {
  getPreferences,
  savePreferences
} from './services/preferencesService'

import './App.css'
import './styles/theme.css'

function App() {
  const [preferences, setPreferences] = useState(getPreferences)

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.theme

    savePreferences(preferences)
  }, [preferences])

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MobileLayout />}>
          <Route index element={<Wallet />} />

          <Route
            path="viagens"
            element={<Trips />}
          />

          <Route
            path="recarga"
            element={<Recharge />}
          />

          <Route
            path="perfil"
            element={
              <Profile
                preferences={preferences}
                onPreferencesChange={setPreferences}
              />
            }
          />
        </Route>

        <Route
          path="cadastro"
          element={<Register />}
        />

        <Route
          path="embarque/:cardId"
          element={<BoardingAccess />}
        />

        <Route
          path="passagens"
          element={<TicketPurchase />}
        />

        <Route
          path="pagamento"
          element={<Payment />}
        />

        <Route
          path="bloqueio"
          element={<Security key="block" mode="block" />}
        />

        <Route
          path="segunda-via"
          element={
            <Security
              key="replacement"
              mode="replacement"
            />
          }
        />

        <Route
          path="operadora"
          element={
            <InstitutionalLayout
              role="operator"
              preferences={preferences}
              onPreferencesChange={setPreferences}
            />
          }
        >
          <Route index element={<OperatorDashboard />} />

          <Route
            path="recargas"
            element={<OperatorRecharges />}
          />
        </Route>

        <Route
          path="gestor"
          element={
            <InstitutionalLayout
              role="manager"
              preferences={preferences}
              onPreferencesChange={setPreferences}
            />
          }
        >
          <Route
            index
            element={
              <section className="dashboard-panel">
                <header className="dashboard-panel-header">
                  <h2>Auditoria</h2>
                </header>

                <p>Painel em desenvolvimento.</p>
              </section>
            }
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App