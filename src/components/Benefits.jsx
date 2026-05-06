import { FaBolt, FaUtensils, FaCreditCard, FaGift } from 'react-icons/fa6'

const benefits = [
  {
    Icon:  FaBolt,
    title: 'Entrega Expressa',
    desc:  'Pedido confirmado e comida na sua porta em até 30 minutos. Monitoramento em tempo real.',
  },
  {
    Icon:  FaUtensils,
    title: 'Variedade Imensa',
    desc:  'Mais de 500 restaurantes parceiros: comida japonesa, italiana, brasileira e muito mais.',
  },
  {
    Icon:  FaCreditCard,
    title: 'Pagamento Fácil',
    desc:  'Cartão, Pix ou vale-refeição — escolha como pagar com total segurança e praticidade.',
  },
  {
    Icon:  FaGift,
    title: 'Programa Fidelidade',
    desc:  'Acumule pontos a cada pedido e troque por descontos, frete grátis e brindes exclusivos.',
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24 bg-brand-dark scroll-mt-[72px]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-brand-orange font-semibold uppercase tracking-widest text-sm mb-3">
            Por que GourmetOn?
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white">
            Benefícios que fazem{' '}
            <span className="text-brand-orange">diferença</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map(b => (
            <div
              key={b.title}
              className="bg-brand-card rounded-2xl p-6 border border-brand-muted hover:border-brand-orange/50 transition-all hover:-translate-y-1 duration-200"
            >
              <b.Icon className="text-4xl text-brand-orange mb-4" />
              <h3 className="font-display text-xl font-bold text-white mb-2">{b.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
