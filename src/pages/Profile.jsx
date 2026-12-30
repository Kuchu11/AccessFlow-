import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Moon,
  Bell,
  LockKeyhole,
  FileText,
  ChevronRight,
  Plus,
  Info
} from 'lucide-react'

import ToggleSwitch from '../components/ToggleSwitch'
import { cards } from '../data/cards'
import { getBalances } from '../services/boardingService'
import { getTickets } from '../services/ticketService'
import { isCardBlocked } from '../services/securityService'
import {
  getRegisteredProfiles
} from '../services/registrationService'

import '../styles/profile.css'

function Profile({ preferences, onPreferencesChange }) {
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [registeredProfiles] = useState(getRegisteredProfiles)
  const [balances] = useState(getBalances)
  const [tickets] = useState(getTickets)

  const profileCards = cards.filter(
    card =>
      ['student', 'transport'].includes(card.id) ||
      registeredProfiles.includes(card.id)
  )

  const lowBalances = [
    balances.student <= 1 ? 'Carteira Estudantil' : null,
    balances.transport < 540 ? 'Vale-Transporte' : null,
    balances.single < 540 ? 'Bilhete Único' : null,
    tickets <= 1 ? 'Passagens avulsas' : null
  ].filter(Boolean)

  function updatePreference(key, value) {
    onPreferencesChange(previous => ({
      ...previous,
      [key]: value
    }))
  }

  return (
    <section className="profile-page">
      <header className="profile-header">
        <div className="profile-avatar">CA</div>

        <div className="profile-identity">
          <h1>Cynthia Alves</h1>
          <p>Perfil fictício · CPF •••.•••.•••-••</p>
        </div>
      </header>

      <div className="profile-theme">
        <Moon size={23} strokeWidth={1.8} />

        <div className="profile-option-text">
          <strong>Modo noturno</strong>
          <small>Alternar aparência do aplicativo</small>
        </div>

        <ToggleSwitch
          label="Modo noturno"
          checked={preferences.theme === 'dark'}
          onChange={checked =>
            updatePreference(
              'theme',
              checked ? 'dark' : 'light'
            )
          }
        />
      </div>

      <section className="profile-section">
        <h2>Meus cartões</h2>

        <div className="profile-group">
          {profileCards.map(card => {
            const blocked = isCardBlocked(card.id)

            return (
              <div className="profile-card-row" key={card.id}>
                <span
                  className="profile-card-color"
                  style={{ backgroundColor: card.color }}
                />

                <div className="profile-option-text">
                  <strong>{card.name}</strong>

                  {registeredProfiles.includes(card.id) && (
                    <small>Perfil cadastrado</small>
                  )}
                </div>

                <span
                  className={`profile-card-status ${
                    blocked ? 'blocked' : ''
                  }`}
                >
                  {blocked ? 'Bloqueado' : 'Ativo'}
                </span>
              </div>
            )
          })}

          <Link
            className="profile-action"
            to="/cadastro"
          >
            <Plus size={20} />

            <span>Adicionar benefício</span>

            <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      <section className="profile-section">
        <h2>Notificações</h2>

        <div className="profile-group">
          <div className="profile-setting">
            <Bell size={22} strokeWidth={1.8} />

            <div className="profile-option-text">
              <strong>Saldo baixo</strong>
              <small>Alertas sobre seus passes</small>
            </div>

            <ToggleSwitch
              label="Alertas de saldo baixo"
              checked={preferences.lowBalanceAlerts}
              onChange={checked =>
                updatePreference('lowBalanceAlerts', checked)
              }
            />
          </div>

          {preferences.lowBalanceAlerts &&
            lowBalances.length > 0 && (
              <div className="profile-balance-alert">
                <Info size={19} />

                <p>
                  Saldo baixo em: {lowBalances.join(', ')}.
                </p>
              </div>
            )}
        </div>
      </section>

      <section className="profile-section">
        <h2>Segurança</h2>

        <div className="profile-group">
          <Link
            className="profile-action danger"
            to="/bloqueio"
          >
            <LockKeyhole size={21} />

            <span>Bloquear meus cartões</span>

            <ChevronRight size={18} />
          </Link>

          <Link
            className="profile-action"
            to="/segunda-via"
          >
            <FileText size={21} />

            <span>Solicitar segunda via</span>

            <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      <section className="profile-section">
        <h2>Privacidade</h2>

        <div className="profile-group">
          <button
            type="button"
            className="profile-action"
            aria-expanded={showPrivacy}
            onClick={() =>
              setShowPrivacy(previous => !previous)
            }
          >
            <FileText size={21} />

            <span>Termos e política</span>

            <ChevronRight
              size={18}
              className={showPrivacy ? 'rotated' : ''}
            />
          </button>

          {showPrivacy && (
            <div className="profile-privacy">
              <h3>Privacidade da demonstração</h3>

              <p>
                O AccessFlow é um projeto acadêmico.
                Os dados utilizados são demonstrativos
                e armazenados localmente no navegador.
              </p>

              <p>
                Nenhum pagamento real é realizado.
                O sistema não possui integração com
                instituições financeiras ou operadoras
                de transporte.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className="profile-footer">
        <strong>AccessFlow</strong>
        <span>Versão 1.0 · Demonstração acadêmica</span>
      </footer>
    </section>
  )
}

export default Profile