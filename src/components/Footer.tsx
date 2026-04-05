import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-headline font-bold mb-4 text-primary-fixed">Bendita Cânfora</h3>
            <p className="text-sm leading-relaxed opacity-70 max-w-sm">
              A única cânfora refinada do Brasil. 50 anos de tradição Bravir levando bem-estar natural para o seu lar.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-widest text-xs opacity-50">Navegação</h4>
            <ul className="space-y-3 text-sm opacity-70">
              <li><Link to="/" className="hover:opacity-100 transition-opacity">Home</Link></li>
              <li><Link to="/loja" className="hover:opacity-100 transition-opacity">Loja</Link></li>
              <li><Link to="/nossa-historia" className="hover:opacity-100 transition-opacity">Nossa História</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-widest text-xs opacity-50">Contato</h4>
            <ul className="space-y-3 text-sm opacity-70">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">mail</span>
                contato@benditacanfora.com.br
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">phone</span>
                (11) 9 9999-9999
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-50">
          <p>© 2024 Bendita Cânfora — Bravir Ind. e Com. Ltda. Todos os direitos reservados.</p>
          <p>CNPJ: 00.000.000/0000-00</p>
        </div>
      </div>
    </footer>
  )
}
