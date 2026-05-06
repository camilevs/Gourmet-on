import { FaInstagram, FaXTwitter, FaFacebook, FaHeart } from 'react-icons/fa6'

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-muted py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#hero" className="font-display text-2xl font-black text-white">
            Gourmet<span className="text-brand-orange">On</span>
          </a>

          {/* Links */}
          <div className="flex flex-wrap gap-6 text-sm text-gray-400">
            <a href="#beneficios" className="hover:text-brand-orange transition">Benefícios</a>
            <a href="#cardapio"   className="hover:text-brand-orange transition">Cardápio</a>
            <a href="#contato"    className="hover:text-brand-orange transition">Contato</a>
            <a href="#"           className="hover:text-brand-orange transition">Termos de Uso</a>
            <a href="#"           className="hover:text-brand-orange transition">Privacidade</a>
          </div>

          {/* Social */}
          <div className="flex gap-4 text-gray-500 text-xl">
            <a href="#" aria-label="Instagram" className="hover:text-brand-orange transition"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"   className="hover:text-brand-orange transition"><FaXTwitter /></a>
            <a href="#" aria-label="Facebook"  className="hover:text-brand-orange transition"><FaFacebook /></a>
          </div>
        </div>

        <p className="text-center text-gray-600 text-xs mt-8">
          © {new Date().getFullYear()} GourmetOn. Todos os direitos reservados. 
          Feito com <FaHeart className="inline text-brand-orange mx-1 align-text-bottom" /> para o Checkpoint 05 de Engenharia de Software.
        </p>
      </div>
    </footer>
  )
}
