import { FaStar } from 'react-icons/fa6'

const testimonials = [
  {
    name:   'Ana Lima',
    role:   'Cliente há 2 anos',
    avatar: 'AL',
    text:   'Melhor app de delivery que já usei! A comida sempre chega quentinha e o rastreamento em tempo real é incrível.',
  },
  {
    name:   'Carlos Melo',
    role:   'Cliente há 1 ano',
    avatar: 'CM',
    text:   'A variedade de restaurantes é absurda. Toda semana descubro um lugar novo e nunca me decepciono.',
  },
  {
    name:   'Juliana Santos',
    role:   'Cliente há 6 meses',
    avatar: 'JS',
    text:   'O programa de fidelidade é viciante! Já ganhei vários fretes grátis. Indico para todos os meus amigos.',
  },
]

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-brand-dark scroll-mt-[72px]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-brand-orange font-semibold uppercase tracking-widest text-sm mb-3">
            Depoimentos
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white">
            Quem usa,{' '}
            <span className="text-brand-orange">aprova</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div
              key={t.name}
              className="bg-brand-card rounded-2xl p-6 border border-brand-muted flex flex-col gap-4"
            >
              {/* Stars */}
              <div className="flex gap-1 text-brand-gold text-lg">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed flex-1">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-2">
                <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center text-white text-xs font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
