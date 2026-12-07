import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link
} from 'react-router-dom'

import MobileLayout from './layouts/MobileLayout'
import Wallet from './pages/Wallet'
import Boarding from './pages/Boarding'
import TicketPurchase from './pages/TicketPurchase'
import TicketBoarding from './pages/TicketBoarding'
import Recharge from './pages/Recharge'
import Payment from './pages/Payment'
import Trips from './pages/Trips'
import Register from './pages/Register'
import './App.css'

function TemporaryPage({ title }) {
  return (
    <section className="temporary-page">
      <h1>{title}</h1>
      <p>Funcionalidade em desenvolvimento.</p>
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
            element={<TemporaryPage title="Perfil" />}
          />
        </Route>

        <Route
          path="cadastro"
          element={<Register />}
        />

        <Route
          path="embarque/ticket"
          element={<TicketBoarding />}
        />

        <Route
          path="embarque/:cardId"
          element={<Boarding />}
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
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App