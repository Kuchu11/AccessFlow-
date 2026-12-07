import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Nfc,
  Smartphone,
  BusFront,
  ShieldCheck,
  ArrowRight,
  RotateCcw
} from 'lucide-react'

import { resetDemo } from '../services/demoService'

import '../styles/presentation.css'
import '../styles/demo.css'

const environments = [
  {
    title: 'Passageiro',
    description: 'Explore a carteira digital, realize embarques simulados, compre passagens e recarregue seus cartões.',
    path: '/',
    icon: Smartphone
  },
  {
    title: 'Operadora',
    description: 'Acompanhe indicadores de mobilidade, linhas de transporte, validações, recargas e repasses.',
    path: '/operadora',
    icon: BusFront
  },
  {
    title: 'Órgão gestor',
    description: 'Consulte eventos de segurança, ocorrências de auditoria e relatórios regulatórios.',
    path: '/gestor',
    icon: ShieldCheck
  }
]

function Presentation() {
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [error, setError] = useState('')

  function handleReset() {
    try {
      resetDemo()
      window.location.reload()
    } catch {
      setError('Não foi possível restaurar a demonstração.')
    }
  }

  return (
    <main className="presentation-page">
      <header className="presentation-header">
        <div className="presentation-brand">
          <span className="presentation-logo">
            <Nfc size={28} />
          </span>

          <strong>AccessFlow</strong>
        </div>

        <span className="presentation-academic">
          Projeto acadêmico · UNIFOR
        </span>
      </header>

      <section className="presentation-content">
        <div className="presentation-introduction">
          <span className="presentation-category">
            Tecnologia e mobilidade urbana
          </span>

          <h1>O celular é o passe.</h1>

          <p>
            Uma nova experiência de mobilidade urbana,
            conectando passageiros, operadoras e órgãos
            gestores em uma única plataforma.
          </p>
        </div>

        <h2 className="presentation-section-title">
          Escolha um ambiente para explorar
        </h2>

        <div className="presentation-environments">
          {environments.map(item => {
            const Icon = item.icon

            return (
              <article
                className="presentation-environment"
                key={item.path}
              >
                <div className="presentation-environment-icon">
                  <Icon size={32} strokeWidth={1.8} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link
                  to={item.path}
                  className="presentation-button"
                >
                  Explorar
                  <ArrowRight size={19} />
                </Link>
              </article>
            )
          })}
        </div>

        <p className="presentation-notice">
          Ambiente demonstrativo. Nenhum pagamento,
          embarque ou operação institucional é realizado
          de forma real.
        </p>

        <div className="demo-reset">
          <button
            type="button"
            className="demo-reset-button"
            aria-expanded={showConfirmation}
            onClick={() => {
              setError('')
              setShowConfirmation(previous => !previous)
            }}
          >
            <RotateCcw size={17} />
            Restaurar demonstração
          </button>

          {showConfirmation && (
            <section className="demo-confirmation">
              <h3>Restaurar dados iniciais?</h3>

              <p>
                Os saldos, movimentações, cadastros,
                bloqueios e preferências desta demonstração
                serão reiniciados.
              </p>

              {error && (
                <p className="demo-error" role="alert">
                  {error}
                </p>
              )}

              <div className="demo-confirmation-actions">
                <button
                  type="button"
                  className="demo-cancel"
                  onClick={() => setShowConfirmation(false)}
                >
                  Cancelar
                </button>

                <button
                  type="button"
                  className="demo-confirm"
                  onClick={handleReset}
                >
                  Restaurar
                </button>
              </div>
            </section>
          )}
        </div>
      </section>
    </main>
  )
}

export default Presentation