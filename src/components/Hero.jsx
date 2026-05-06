import { FaUtensils, FaStar } from 'react-icons/fa6'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden scroll-mt-[72px]"
    >
      {/* Background image via Unsplash (food) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80')",
        }}
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <p className="text-brand-orange font-body font-semibold tracking-widest uppercase text-sm mb-4 animate-fade-up flex items-center gap-2">
          <FaUtensils /> O delivery que você merece
        </p>

        <h1 className="font-display text-5xl md:text-7xl font-black text-white leading-tight mb-6 animate-fade-up">
          Sabor na sua{' '}
          <span className="text-brand-orange">porta,</span>
          <br />
          do jeito certo.
        </h1>

        <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 animate-fade-up leading-relaxed">
          O <strong className="text-white">GourmetOn</strong> conecta você aos melhores restaurantes da cidade com entrega
          rápida, pagamento fácil e pratos incríveis.
        </p>

        <div className="flex flex-wrap gap-4 animate-fade-up">
          <a
            href="#cardapio"
            className="bg-brand-orange text-white font-semibold px-8 py-3 rounded-full hover:brightness-110 transition text-base"
          >
            Ver Cardápio
          </a>
          <a
            href="#beneficios"
            className="border border-white/30 text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition text-base"
          >
            Saiba Mais
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap gap-8 animate-fade-up">
          {[
            { value: '500+',  label: 'Restaurantes' },
            { value: '30 min', label: 'Entrega média' },
            { value: '4.9',   label: 'Avaliação', Icon: FaStar },
          ].map(s => (
            <div key={s.label}>
              <p className="font-display text-3xl font-black text-brand-orange flex items-center gap-1">
                {s.value}
                {s.Icon && <s.Icon className="text-brand-gold text-2xl" />}
              </p>
              <p className="text-gray-400 text-sm mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
