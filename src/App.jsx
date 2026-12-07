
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

          <Route
            path="embarque/ticket"
            element={<TemporaryPage title="QR Code de embarque" />}
          />
        </Route>

        <Route
          path="embarque/:cardId"
          element={<Boarding />}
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