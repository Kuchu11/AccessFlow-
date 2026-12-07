import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  BusFront,
  CreditCard,
  Check,
  ShieldCheck
} from 'lucide-react'

import {
  registerProfile,
  isProfileRegistered
} from '../services/registrationService'

import '../styles/register.css'

const profiles = [
  {
    id: 'student',
    name: 'Estudante',
    description: 'Traga a carteira emitida pela Etufor',
    card: 'Carteira Estudantil',
    institution: 'UNIFOR · Estudante',
    color: '#19764A',
    icon: FileText
  },
  {
    id: 'transport',
    name: 'Vale-transporte da empresa',
    description: 'Use o cartão que a empresa já fornece',
    card: 'Vale-Transporte',
    institution: 'Estágio · Construtora Horizonte',
    color: '#3159C7',
    icon: BusFront
  },
  {
    id: 'ticket',
    name: 'Avulso',
    description: 'Sem vínculo. Passagens avulsas por QR Code',
    card: 'Passagens avulsas',
    institution: 'Tarifa inteira',
    color: '#BE3026',
    icon: CreditCard
  }
]

function Register() {
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [selected, setSelected] = useState(null)
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState('')

  const profile = profiles.find(item => item.id === selected)

  function handleBack() {
    if (step === 1 || step === 4) {
      navigate('/')
      return
    }

    setStep(previous => previous - 1)
  }

  function handleSelection(profileId) {
    setSelected(profileId)
    setAccepted(false)
    setError('')
    setStep(2)
  }

  function handleConfirmation() {
    if (!accepted) {
      return
    }

    if (registerProfile(selected)) {
      setStep(4)
    } else {
      setError('Não foi possível concluir o cadastro.')
    }
  }

  return (
    <main className="mobile-layout register-page">
      <header className="register-header">
        <button
          type="button"
          className="register-back"
          aria-label="Voltar"
          onClick={handleBack}
        >
          <ChevronLeft size={24} />
        </button>

        <span>Passo {step} de 4</span>
      </header>

      {step === 1 && (
        <>
          <section className="register-introduction">
            <h1>Como você usa o ônibus?</h1>

            <p>
              Escolha o benefício. Dá para adicionar outro depois.
            </p>
          </section>

          <div className="register-options">
            {profiles.map(item => {
              const Icon = item.icon

              return (
                <button
                  key={item.id}
                  type="button"
                  className="register-option"
                  onClick={() => handleSelection(item.id)}
                >
                  <span
                    className="register-option-icon"
                    style={{ backgroundColor: item.color }}
                  >
                    <Icon size={25} strokeWidth={1.8} />
                  </span>

                  <div className="register-option-details">
                    <h2>{item.name}</h2>
                    <p>{item.description}</p>
                  </div>

                  <ChevronRight
                    className="register-chevron"
                    size={22}
                  />
                </button>
              )
            })}
          </div>
        </>
      )}

      {step === 2 && profile && (
        <>
          <section className="register-introduction">
            <h1>Seu benefício</h1>

            <p>
              Confira o passe associado ao perfil escolhido.
            </p>
          </section>

          <article
            className="register-preview-card"
            style={{ backgroundColor: profile.color }}
          >
            <div className="register-preview-heading">
              <div>
                <p>{profile.institution}</p>
                <h2>{profile.card}</h2>
              </div>

              <CreditCard size={26} />
            </div>

            <div className="register-preview-footer">
              <span>Cartão demonstrativo</span>
              <span className="card-avatar">CA</span>
            </div>
          </article>

          <div className="register-information">
            <ShieldCheck size={24} />

            <p>
              {isProfileRegistered(selected)
                ? 'Este perfil já foi cadastrado nesta demonstração.'
                : 'Este é um benefício fictício utilizado para demonstrar o funcionamento do AccessFlow.'}
            </p>
          </div>

          <button
            className="register-primary-button"
            onClick={() => setStep(3)}
          >
            Continuar
          </button>
        </>
      )}

      {step === 3 && profile && (
        <>
          <section className="register-introduction">
            <h1>Confirme seu cadastro</h1>

            <p>
              Revise as informações antes de continuar.
            </p>
          </section>

          <section className="register-review">
            <div>
              <span>Perfil</span>
              <strong>{profile.name}</strong>
            </div>

            <div>
              <span>Benefício</span>
              <strong>{profile.card}</strong>
            </div>

            <div>
              <span>Ambiente</span>
              <strong>Demonstração</strong>
            </div>
          </section>

          <label className="register-consent">
            <input
              type="checkbox"
              checked={accepted}
              onChange={event => setAccepted(event.target.checked)}
            />

            <span>
              Estou ciente de que este cadastro é demonstrativo
              e não emite um passe de transporte real.
            </span>
          </label>

          {error && (
            <p className="register-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="register-primary-button"
            disabled={!accepted}
            onClick={handleConfirmation}
          >
            Confirmar cadastro
          </button>
        </>
      )}

      {step === 4 && profile && (
        <section className="register-success" role="status">
          <div className="register-success-icon">
            <Check size={46} strokeWidth={3} />
          </div>

          <h1>Cadastro concluído!</h1>

          <p>
            Seu perfil foi registrado com sucesso na demonstração.
          </p>

          <strong>{profile.name}</strong>

          {selected === 'ticket' && (
            <button
              className="register-primary-button"
              onClick={() =>
                navigate('/passagens', { replace: true })
              }
            >
              Comprar passagens
            </button>
          )}

          <button
            className="register-primary-button"
            onClick={() => navigate('/', { replace: true })}
          >
            Ir para carteira
          </button>

          <button
            className="register-secondary-button"
            onClick={() => {
              setSelected(null)
              setAccepted(false)
              setStep(1)
            }}
          >
            Adicionar outro benefício
          </button>
        </section>
      )}
    </main>
  )
}

export default Register