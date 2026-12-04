import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Send,
} from 'lucide-react'
import { SOCIAL_LINKS } from '../data/socials'

const DEMAND_TYPES = ['Oportunidade / Vaga', 'Projeto / Automação']

const INITIAL_FORM = {
  name: '',
  email: '',
  demandType: 'Projeto / Automação',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values) {
  const errors = {}

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo (mínimo 2 caracteres).'
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Informe um endereço de e-mail válido.'
  }

  if (!values.demandType) {
    errors.demandType = 'Selecione o tipo de demanda.'
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.'
  }

  return errors
}

export default function Contact() {
  const contactChannels = SOCIAL_LINKS.filter((item) => item.showInContact)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const isSubmitting = status.type === 'loading'

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
    if (status.type === 'success' || status.type === 'error') {
      setStatus({ type: 'idle', message: '' })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setStatus({ type: 'loading', message: '' })

    const webhookUrl = import.meta.env.VITE_CONTACT_WEBHOOK_URL?.trim()
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      demandType: formData.demandType,
      message: formData.message.trim(),
      source: 'carlosmacedoo.com.br',
      submittedAt: new Date().toISOString(),
    }

    try {
      if (!webhookUrl) {
        console.warn(
          '[Contato] VITE_CONTACT_WEBHOOK_URL não definida. Executando envio simulado localmente.',
          payload,
        )
        await new Promise((resolve) => setTimeout(resolve, 900))
        setStatus({
          type: 'success',
          message:
            'Mensagem registrada em modo de demonstração local! Em produção, o envio será entregue diretamente via Webhook (n8n).',
        })
        setFormData(INITIAL_FORM)
        return
      }

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Webhook respondeu com status ${response.status}`)
      }

      setStatus({
        type: 'success',
        message:
          'Mensagem enviada com sucesso! Obrigado pelo contato — retornarei em breve.',
      })
      setFormData(INITIAL_FORM)
    } catch (error) {
      console.error('[Contato] Erro ao enviar formulário:', error)
      setStatus({
        type: 'error',
        message:
          'Não foi possível enviar sua mensagem agora. Tente novamente ou utilize um dos canais diretos ao lado.',
      })
    }
  }

  return (
    <section id="contato" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-80 w-[600px] -translate-x-1/2 rounded-full bg-aid-blue-500/15 blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full border border-aid-blue-400/50 bg-aid-blue-500/20 px-3 py-1 text-xs font-semibold tracking-wider text-aid-blue-300 uppercase">
            Contato
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Vamos conversar sobre sua próxima oportunidade ou projeto
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Disponível para vagas de Desenvolvimento Full Stack (CLT/PJ) e projetos de
            criação de sites, agentes de IA e automações inteligentes.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
            className="space-y-3 lg:col-span-5"
          >
            {contactChannels.map((channel) => {
              const Icon = channel.icon
              const isMail = channel.href.startsWith('mailto:')

              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-200 hover:border-aid-green-400/50 hover:bg-white/[0.08]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/80 text-zinc-200 transition-colors group-hover:border-aid-green-400/50 group-hover:text-aid-green-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-400">
                        {channel.label}
                      </p>
                      <p className="truncate text-sm font-semibold text-white">
                        {channel.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aid-green-300" />
                </a>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
            className="rounded-2xl bg-gradient-to-br from-aid-green-400/85 via-aid-blue-500/75 to-aid-green-500/50 p-[1.5px] shadow-[0_0_45px_rgba(73,116,61,0.22)] lg:col-span-7"
          >
            <div className="h-full rounded-[14.5px] bg-[#0B0F17]/95 p-6 backdrop-blur-xl sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold tracking-wider text-zinc-200 uppercase"
                    >
                      Nome
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(event) => handleFieldChange('name', event.target.value)}
                      placeholder="Seu nome completo"
                      className="w-full rounded-xl border border-aid-green-400/45 bg-zinc-950/90 px-4 py-3 text-sm text-white placeholder-zinc-400/75 transition-all duration-200 hover:border-aid-green-300/75 focus:border-aid-green-300 focus:ring-2 focus:ring-aid-green-400/30 focus:shadow-[0_0_20px_rgba(73,116,61,0.28)] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold tracking-wider text-zinc-200 uppercase"
                    >
                      E-mail
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(event) => handleFieldChange('email', event.target.value)}
                      placeholder="voce@empresa.com.br"
                      className="w-full rounded-xl border border-aid-green-400/45 bg-zinc-950/90 px-4 py-3 text-sm text-white placeholder-zinc-400/75 transition-all duration-200 hover:border-aid-green-300/75 focus:border-aid-green-300 focus:ring-2 focus:ring-aid-green-400/30 focus:shadow-[0_0_20px_rgba(73,116,61,0.28)] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="mb-2 block text-xs font-semibold tracking-wider text-zinc-200 uppercase">
                    Tipo de demanda
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup">
                    {DEMAND_TYPES.map((option) => {
                      const selected = formData.demandType === option
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => handleFieldChange('demandType', option)}
                          className={`flex items-center justify-center rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                            selected
                              ? 'border-aid-green-300/85 bg-aid-green-500/25 text-aid-green-200 shadow-[0_0_22px_rgba(73,116,61,0.34)]'
                              : 'border-aid-green-400/35 bg-zinc-950/85 text-zinc-200 hover:border-aid-green-300/65 hover:text-white'
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                  {errors.demandType && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.demandType}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-semibold tracking-wider text-zinc-200 uppercase"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(event) => handleFieldChange('message', event.target.value)}
                    placeholder="Conte brevemente sobre a vaga, projeto ou automação que você precisa..."
                    className="w-full resize-none rounded-xl border border-aid-green-400/45 bg-zinc-950/90 px-4 py-3 text-sm text-white placeholder-zinc-400/75 transition-all duration-200 hover:border-aid-green-300/75 focus:border-aid-green-300 focus:ring-2 focus:ring-aid-green-400/30 focus:shadow-[0_0_20px_rgba(73,116,61,0.28)] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                {status.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-aid-green-400/45 bg-aid-green-500/15 p-3.5 text-sm text-aid-green-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-aid-green-300" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aid-green-500 to-aid-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(73,116,61,0.34)] transition-all duration-300 hover:brightness-115 hover:shadow-[0_0_34px_rgba(29,78,216,0.48)] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enviando mensagem...
                    </>
                  ) : (
                    <>
                      Enviar Mensagem
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
