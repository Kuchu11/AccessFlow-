import {
  lazy,
  Suspense,
  useEffect,
  useState
} from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import MobileLayout from './layouts/MobileLayout'
import DemoNavigation from './components/DemoNavigation'
import Wallet from './pages/Wallet'

import {
  getPreferences,
  savePreferences
} from './services/preferencesService'

import './App.css'
import './styles/theme.css'

const InstitutionalLayout = lazy(
  () => import('./layouts/InstitutionalLayout')
)

const BoardingAccess = lazy(
  () => import('./components/BoardingAccess')
)

const Presentation = lazy(
  () => import('./pages/Presentation')
)

const TicketPurchase = lazy(
  () => import('./pages/TicketPurchase')
)

const Recharge = lazy(
  () => import('./pages/Recharge')
)

const Payment = lazy(
  () => import('./pages/Payment')
)

const Trips = lazy(
  () => import('./pages/Trips')
)

const Register = lazy(
  () => import('./pages/Register')
)

const Security = lazy(
  () => import('./pages/Security')
)

const Profile = lazy(
  () => import('./pages/Profile')
)

const OperatorDashboard = lazy(
  () => import('./pages/OperatorDashboard')
)

const OperatorRecharges = lazy(
  () => import('./pages/OperatorRecharges')
)

const ManagerDashboard = lazy(
  () => import('./pages/ManagerDashboard')
)

const RegulatoryReports = lazy(
  () => import('./pages/RegulatoryReports')
)

function LoadingScreen() {
  return (
    <main
      role="status"
      className="temporary-page"
      style={{ textAlign: 'center', paddingTop: '80px' }}
    >
      <h1>AccessFlow</h1>
      <p>Carregando...</p>
    </main>
  )
}

function App() {
  const [preferences, setPreferences] = useState(getPreferences)

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.theme

    savePreferences(preferences)
  }, [preferences])

  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route
            path="apresentacao"
            element={<Presentation />}
          />

          <Route element={<DemoNavigation />}>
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
              <Route index element={<ManagerDashboard />} />

              <Route
                path="relatorios"
                element={<RegulatoryReports />}
              />
            </Route>
          </Route>

          <Route
            path="*"
            element={<Navigate to="/apresentacao" replace />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App