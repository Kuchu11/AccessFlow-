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
import './App.css'

function TemporaryPage({ title }) {
  return (
    <section className="temporary-page">
      <h1>{title}</h1>

      <p>Funcionalidade em desenvolvimento.</p>

      {title === 'Recarga' && (
        <p>
          <Link to="/passagens">
            Comprar passagens avulsas
          </Link>
        </p>
      )}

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
            element={<TemporaryPage title="Viagens" />}
          />

          <Route
            path="recarga"
            element={<TemporaryPage title="Recarga" />}
          />

          <Route
            path="perfil"
            element={<TemporaryPage title="Perfil" />}
          />

          <Route
            path="cadastro"
            element={<TemporaryPage title="Cadastro" />}
          />
        </Route>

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
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App