import { useState } from 'react'
import { MdCheckCircle } from 'react-icons/md'

export default function ContactForm() {
  const [form,    setForm]    = useState({ name: '', email: '' })
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email) return
    // Simulação: em produção, enviar para backend/email service
    setSuccess(true)
    setForm({ name: '', email: '' })
  }

  return (
    <section id="contato" className="py-24 bg-brand-card scroll-mt-[72px]">
      <div className="max-w-xl mx-auto px-6 text-center">
        <p className="text-brand-orange font-semibold uppercase tracking-widest text-sm mb-3">
          Fique por dentro
        </p>
        <h2 className="font-display text-4xl font-black text-white mb-4">
          Receba nossas{' '}
          <span className="text-brand-orange">novidades</span>
        </h2>
        <p className="text-gray-400 mb-8">
          Cadastre seu e-mail e seja o primeiro a saber sobre promoções exclusivas,
          novos restaurantes e atualizações do app.
        </p>

        {success ? (
          <div className="bg-green-900/30 border border-green-500/40 text-green-400 rounded-2xl p-6 text-sm font-medium">
            <MdCheckCircle className="inline mr-2 text-lg align-text-bottom" /> Cadastro realizado com sucesso! Em breve você receberá nossas novidades.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Seu nome"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="bg-brand-dark border border-brand-muted rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-orange transition text-sm"
            />
            <input
              type="email"
              placeholder="Seu melhor e-mail *"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="bg-brand-dark border border-brand-muted rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-orange transition text-sm"
            />
            <button
              type="submit"
              className="bg-brand-orange text-white font-semibold py-3 rounded-xl hover:brightness-110 transition mt-2"
            >
              Quero receber novidades →
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
