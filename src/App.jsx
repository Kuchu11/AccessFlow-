import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link
} from 'react-router-dom'
import { LockKeyhole, FileText } from 'lucide-react'

import MobileLayout from './layouts/MobileLayout'
import BoardingAccess from './components/BoardingAccess'
import Wallet from './pages/Wallet'
import TicketPurchase from './pages/TicketPurchase'
import Recharge from './pages/Recharge'
import Payment from './pages/Payment'
import Trips from './pages/Trips'
import Register from './pages/Register'
import Security from './pages/Security'
import './App.css'

function TemporaryProfile() {
  return (
    <section className="temporary-page">
      <h1>Perfil</h1>

      <p>Gerencie a segurança dos seus cartões.</p>

      <div className="security-access-links">
        <Link to="/bloqueio">
          <LockKeyhole size={21} />
          Bloquear ou desbloquear cartão
        </Link>

        <Link to="/segunda-via">
          <FileText size={21} />
          Solicitar segunda via
        </Link>
      </div>

      <Link to="/">Voltar para carteira</Link>
    </section>
  )
}

function App() {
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
            element={<TemporaryProfile />}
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
            <Security key="replacement" mode="replacement" />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App