import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
  ShieldCheck,
  CreditCard,
  FileText,
  Check
} from 'lucide-react'
import { cards } from '../data/cards'
import {
  isCardBlocked,
  blockCard,
  unblockCard,
  requestReplacement,
  getReplacementRequests
} from '../services/securityService'
import '../styles/security.css'

function Security({ mode = 'block' }) {
  const navigate = useNavigate()

  const [authenticated, setAuthenticated] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [notice, setNotice] = useState('')

  const replacement = mode === 'replacement'

  const availableCards = replacement
    ? cards.filter(card => card.id !== 'ticket')
    : cards

  const selected = availableCards.find(
    card => card.id === selectedId
  )

  const blocked = selected
    ? isCardBlocked(selected.id)
    : false

  const requests = getReplacementRequests()

  const existingRequest = requests.find(
    request => request.cardId === selectedId
  )

  function handleBack() {
    if (selectedId) {
      setSelectedId(null)
      setNotice('')
      return
    }

    if (authenticated) {
      setAuthenticated(false)
      return
    }

    navigate('/perfil')
  }

  function handleAction() {
    if (!selected) {
      return
    }

    if (replacement) {
      const request = requestReplacement(selected.id)

      setNotice(
        request
          ? 'Solicitação de segunda via registrada.'
          : 'Não foi possível registrar a solicitação.'
      )

      return
    }

    const success = blocked
      ? unblockCard(selected.id)
      : blockCard(selected.id)

    setNotice(
      success
        ? blocked
          ? 'Cartão desbloqueado com sucesso.'
          : 'Cartão bloqueado com sucesso.'
        : 'Não foi possível alterar o cartão.'
    )
  }

  return (
    <main className="mobile-layout security-page">
      <header className="security-header">
        <button
          type="button"
          className="security-back"
          aria-label="Voltar"
          onClick={handleBack}
        >
          <ChevronLeft size={24} />
        </button>
      </header>

      {!authenticated ? (
        <form
          className="security-login"
          onSubmit={event => {
            event.preventDefault()
            setAuthenticated(true)
          }}
        >
          <h1>
            {replacement
              ? 'Solicitar segunda via'
              : 'Bloquear cartão'}
          </h1>

          <p className="security-description">
            {replacement
              ? 'Identifique-se para solicitar uma nova via do seu cartão.'
              : 'Em caso de perda ou roubo, bloqueie seu cartão. Identifique-se para continuar.'}
          </p>

          <label htmlFor="security-email">
            CPF ou e-mail
          </label>

          <input
            id="security-email"
            type="text"
            value="demo@example.com"
            readOnly
          />

          <label htmlFor="security-password">
            Senha
          </label>

          <input
            id="security-password"
            type="password"
            value="demo123"
            readOnly
          />

          <div className="security-information">
            <ShieldCheck size={21} />

            <p>
              Credenciais fictícias apenas para a demonstração. Nenhum login real é realizado.
            </p>
          </div>

          <button
            type="submit"
            className="security-primary"
          >
            Entrar
          </button>
        </form>
      ) : !selected ? (
        <>
          <h1>
            {replacement
              ? 'Solicitar segunda via'
              : 'Gerenciar cartões'}
          </h1>

          <p className="security-description">
            Selecione o cartão que deseja gerenciar.
          </p>

          <div className="security-card-list">
            {availableCards.map(card => {
              const cardBlocked = isCardBlocked(card.id)

              const requested = requests.some(
                request => request.cardId === card.id
              )

              return (
                <button
                  key={card.id}
                  className="security-card-option"
                  onClick={() => {
                    setSelectedId(card.id)
                    setNotice('')
                  }}
                >
                  <span
                    className="security-card-icon"
                    style={{ backgroundColor: card.color }}
                  >
                    {cardBlocked
                      ? <LockKeyhole size={23} />
                      : <CreditCard size={23} />}
                  </span>

                  <div className="security-card-details">
                    <strong>{card.name}</strong>

                    <small>
                      {cardBlocked ? 'Bloqueado' : 'Ativo'}
                      {requested && ' · 2ª via solicitada'}
                    </small>
                  </div>

                  <ChevronRight size={20} />
                </button>
              )
            })}
          </div>
        </>
      ) : (
        <>
          <h1>
            {replacement
              ? 'Segunda via'
              : blocked
                ? 'Desbloquear cartão'
                : 'Bloquear cartão'}
          </h1>

          <article
            className="security-preview"
            style={{ backgroundColor: selected.color }}
          >
            <div className="security-preview-header">
              <div>
                <p>{selected.institution}</p>
                <h2>{selected.name}</h2>
              </div>

              <CreditCard size={25} />
            </div>

            <div className="security-preview-footer">
              <span>
                {blocked ? 'Bloqueado' : 'Ativo'}
              </span>

              <span className="card-avatar">CA</span>
            </div>
          </article>

          {replacement ? (
            existingRequest ? (
              <div className="security-request">
                <FileText size={27} />

                <h2>Solicitação registrada</h2>

                <p>Protocolo demonstrativo</p>

                <strong>{existingRequest.id}</strong>

                <span>{existingRequest.status}</span>

                <p>
                  A emissão real depende do órgão responsável.
                </p>
              </div>
            ) : (
              <div className="security-information">
                <FileText size={23} />

                <p>
                  Registre uma solicitação demonstrativa de
                  segunda via. Nenhum cartão real será emitido.
                </p>
              </div>
            )
          ) : (
            <div className="security-information">
              <ShieldCheck size={23} />

              <p>
                {blocked
                  ? 'Ao desbloquear, você poderá voltar a utilizar este passe.'
                  : 'O bloqueio impedirá novos embarques, sem excluir seu saldo ou histórico.'}
              </p>
            </div>
          )}

          {notice && (
            <div className="security-notice" role="status">
              <Check size={20} />
              <span>{notice}</span>
            </div>
          )}

          <button
            className={`security-primary ${
              !replacement && !blocked ? 'danger' : ''
            }`}
            onClick={handleAction}
            disabled={replacement && Boolean(existingRequest)}
          >
            {replacement
              ? existingRequest
                ? 'Segunda via solicitada'
                : 'Confirmar solicitação'
              : blocked
                ? 'Confirmar desbloqueio'
                : 'Confirmar bloqueio'}
          </button>

          <button
            className="security-secondary"
            onClick={() => navigate('/')}
          >
            Voltar para carteira
          </button>
        </>
      )}
    </main>
  )
}

export default Security