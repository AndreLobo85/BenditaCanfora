import { useState } from 'react'
import { Link } from 'react-router-dom'

const reviews = [
  { name: 'Mariana S.', city: 'Curitiba', rating: 5, date: 'há 2 dias', text: 'O cheiro de limpeza que fica no guarda-roupa é maravilhoso. Acabou o cheiro de mofo em poucos dias. Não troco mais por naftalina!' },
  { name: 'Carlos T.', city: 'São Paulo', rating: 5, date: 'há 1 semana', text: 'Uso o spray no quarto antes de dormir. O frescor da cânfora ajuda muito no relaxamento. Produto de altíssima qualidade.' },
  { name: 'Lucia M.', city: 'Rio de Janeiro', rating: 5, date: 'há 2 semanas', text: 'Finalmente encontrei cânfora refinada de verdade. É visível a pureza das pastilhas. A embalagem é linda e o efeito é rápido.' },
]

const related = [
  { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzmJfYojhQem0wAaKzIlOepnv2esiVM9mMRP5jNRjFQcIbvopFVgZ6ghyQBcFR0hw1zXzInYCD9MOxEJildrEOee0uXMMxbl2ruJlLOCVYwU7oXNn8OE1W8k5WRu85nli4tjQZCScNUNkzyw-V5HNpTmWUVUGkTBrT6XX_T4vuuOHeyNuEX1-glYfehwP8NlB2puJeLfab254Kf36enLMZnlf8kV5rb9g5_Nio1-YFdXhz6pQPdaemoIhdiK7CwUKDfNW3V759ds5p', cat: 'Bem-estar', name: 'Gel Corporal Relaxante Cânfora', price: 'R$ 45,90' },
  { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqqKHyqfPRgyvZZLyE3vVDVVPn-pAQ9ibianQRX8xtGag8kDk7EIgnNsyPnuUrVDQa9U3K4SWOl-GFoucLgjgEpmaZYJyseWXR3tmx_FLwNZqsFvEBjUd32iw5DD6biTYc6nMHRxvTpmetj9xPssDwzqINMANKhOEMerMS6EPvWp-3sDMyL54xm799qB6pGe0gSgECr-x81tvZGNxAWtEEMc9Io3yoTppxoq_IkonmP9YJKS3rbCukS0HLsRKtrgBFRjZYZvms50h6', cat: 'Sustentável', name: 'Refil Pastilhas — Pack Econômico', price: 'R$ 58,00' },
  { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4Gz25xtLnZ3f3QiLsfB674XNZdBVLuwR8fAcLXdDdYqNYO0k04fHRwwPy3jc8vLp4TeL9KqfLz11xjeEZ6DUfAF1Nu3nItS44EWzvVyhtNSPnIC8aiEqlSZV7hzPKDUg16Nm7phuISAlOetS53-j0Mm3-iMaTsm-s3JfBdvxoLj7CeXAAwKJKws1IPdii2vTGaUAM5W9TXeuoHa5nD_-P-s7fJHqtoQidSQhBB9lFCh8R7_0uSADNDUOzgZbZjTfEVVQDPFE3gqhO', cat: 'Proteção', name: 'Tabletes Concentrados — 50g', price: 'R$ 18,90' },
]

const tabs = ['Descrição', 'Como usar', 'Ingredientes', 'Dúvidas Frequentes']

const tabContent: Record<string, React.ReactNode> = {
  'Descrição': (
    <div className="max-w-3xl space-y-4">
      <p className="text-on-surface-variant text-lg leading-relaxed">
        A Bendita Cânfora resgata o cuidado ancestral das casas brasileiras com um toque de modernidade e pureza. Nossas pastilhas de 200g são produzidas através de um processo de refinamento que garante a liberação gradual de aroma, mantendo a proteção contra umidade e insetos por muito mais tempo.
      </p>
      <p className="text-on-surface-variant text-lg leading-relaxed">
        Ideal para closets, gavetas de linho e bibliotecas. O aroma característico da cânfora traz uma sensação imediata de limpeza e frescor terapêutico para todo o ambiente.
      </p>
    </div>
  ),
  'Como usar': (
    <div className="max-w-3xl space-y-6">
      {['Coloque 2–3 pastilhas em um sachê ou vasilha aberta dentro do armário ou gaveta.', 'Substitua a cada 30–45 dias ou quando o aroma diminuir.', 'Para ambientes maiores, use múltiplos pontos de distribuição para melhor cobertura.'].map((step, i) => (
        <div key={i} className="flex gap-4 items-start">
          <span className="w-8 h-8 rounded-full bg-tertiary text-on-tertiary font-bold flex items-center justify-center flex-shrink-0 text-sm">{i + 1}</span>
          <p className="text-on-surface-variant text-lg leading-relaxed">{step}</p>
        </div>
      ))}
    </div>
  ),
  'Ingredientes': (
    <div className="max-w-3xl">
      <p className="text-on-surface-variant text-lg leading-relaxed mb-4">Cânfora refinada (Cinnamomum camphora) 99.9% — Pureza farmacêutica garantida.</p>
      <p className="text-on-surface-variant text-sm">Sem corantes artificiais, sem fragrâncias sintéticas, sem conservantes.</p>
    </div>
  ),
  'Dúvidas Frequentes': (
    <div className="max-w-3xl space-y-6">
      {[
        { q: 'É seguro para crianças e animais?', a: 'Mantenha fora do alcance de crianças e animais. Não ingerir. Para uso adulto supervisionado.' },
        { q: 'Quanto tempo dura um pacote?', a: 'Cada pastilha dura aproximadamente 30–45 dias dependendo do ambiente e ventilação.' },
        { q: 'Posso usar no carro?', a: 'Sim! Coloque uma pastilha em um sachê ventilado dentro do carro para refrescar e proteger estofados.' },
      ].map(({ q, a }) => (
        <div key={q}>
          <h4 className="font-headline font-bold text-on-background mb-2">{q}</h4>
          <p className="text-on-surface-variant">{a}</p>
        </div>
      ))}
    </div>
  ),
}

export default function ProdutoPage() {
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('Descrição')

  return (
    <main className="pt-24 pb-16 max-w-7xl mx-auto px-6 lg:px-8 bg-surface min-h-screen">
      {/* Breadcrumbs */}
      <nav className="flex mb-8 text-sm text-on-surface-variant gap-2 items-center">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <Link to="/loja" className="hover:text-primary transition-colors">Aromatizadores</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-bold text-primary">Pastilhas de Cânfora</span>
      </nav>

      {/* Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Gallery */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="col-span-2 aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-low editorial-shadow">
            <img
              alt="Bendita Cânfora Pastilhas"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJfMp1ZafNFc4PCOS_Cj98vDxRULjsjaGu_juLhZOGcSUfdUbUmgh0ONu3G9n_cl7YnV-_JQ2qNQ6w_AzxDpbvT2TqSIrpAASbC57j23mT-Akw9KitsYsK5ur4Ug368rn466lIj400QFbXq0s9sWT5iHLbTI4z7iq3NF1RaMeq2e9s_M5SeySZ1eAxGy-tCT7MFOMKh7AW8rNJ7k64Y-QCwtazdHRoO9iM0rZQ-oFCenWFR2gA5drzYOBU5cZIO7NVJlU6zXlD5mG6"
            />
          </div>
          <div className="aspect-square rounded-xl overflow-hidden bg-surface-container-low editorial-shadow">
            <img
              alt="Cânfora em armário"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY0f688mQOpIkQlIKAh10omK9Inu7y5zk7X1_zn_rYpZLdtJPggisTMtYHiTdUahThZ5uvccuQRXCpTKRXxvvPY8b8dx46Tyf2QoIhax-woJY62P32gYSkR3R1_emkRKHu6J5UnMe33RrTVWMwOst57g6ugZ-Mr4EtEBcSCp2hqOPBwXaIPQewXL41jeh-Xv_xe6ilh4Vn0ZQIRSyMNm-D1a0i7b_AL_aMBnPEW_8z_x1wt2cNTEXNpB6RdNQB"
            />
          </div>
          <div className="aspect-square rounded-xl overflow-hidden bg-surface-container-low editorial-shadow">
            <img
              alt="Textura da cânfora"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvQgnkzHTyfZBKxsAv6Eh2z5-sbd2b9PlcvTwefgjPwXlpv6sc4qLsjdsjeZB-zHU85m3X0J4vSoWHA2Ai9znOkwMGafXYBqMwgwGPZ3QWE_1OmsmKc5TXkWFO9VZYaZbAmhUI_9C6KbWeow51cD1Ewyc6oV7Xy8eRRY0Uw9m4Bft2v2oAKIoCFviJMJ_3vJ0DYXtA5YvksLP9DYciduqbjgmqSmhRDKxa6THc1LPS4D6PoPy0xMMftUyK7dPH1b53pgOKlEV5d6rG"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="inline-flex bg-tertiary-container/10 text-on-tertiary-fixed-variant px-3 py-1 rounded-full text-xs font-bold w-fit">
            Bravir: 50 Anos de Qualidade
          </div>
          <div>
            <h1 className="text-4xl lg:text-5xl font-headline font-bold text-on-surface leading-tight">
              Pastilhas de Cânfora Refinada — 200g
            </h1>
            <p className="mt-4 text-lg text-on-surface-variant font-medium">
              Protege e perfuma seus armários naturalmente com a pureza da nossa extração clássica.
            </p>
          </div>
          <div className="flex items-center gap-4 py-2">
            <span className="text-3xl font-headline font-extrabold text-primary">R$ 32,90</span>
            <span className="text-on-surface-variant line-through text-lg">R$ 39,90</span>
            <span className="px-2 py-1 bg-error-container text-on-error-container text-xs font-bold rounded">-17%</span>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: 'shield', label: 'Anti-mofo' },
              { icon: 'bug_report', label: 'Anti-traças' },
              { icon: 'eco', label: 'Sem aerossol' },
              { icon: 'check_circle', label: 'Fácil de usar' },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low">
                <span className="material-symbols-outlined text-primary">{icon}</span>
                <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </div>

          {/* Qty + Buy */}
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-surface-container-low rounded-xl px-2">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="p-3 text-primary hover:opacity-70"
                >
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <span className="px-4 font-bold text-lg">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="p-3 text-primary hover:opacity-70"
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
              <button className="flex-1 bg-gradient-to-br from-primary to-primary-container text-white py-4 px-8 rounded-xl font-bold text-lg editorial-shadow hover:opacity-90 active:scale-[0.98] transition-all">
                Comprar agora
              </button>
            </div>
            <p className="text-xs text-center text-on-surface-variant italic">
              Frete grátis para todo Brasil em pedidos acima de R$ 150
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-24">
        <div className="flex border-b border-outline-variant/30 overflow-x-auto no-scrollbar mb-10">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-4 font-headline font-medium whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? 'text-primary font-bold border-b-4 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        {tabContent[activeTab]}
      </div>

      {/* Related Products */}
      <div className="mt-24">
        <h2 className="text-3xl font-headline font-bold text-on-surface mb-12">
          Clientes que compraram também levaram
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {related.map(({ img, cat, name, price }) => (
            <div key={name} className="bg-surface-container-low p-4 rounded-xl editorial-shadow group cursor-pointer transition-transform hover:-translate-y-2">
              <div className="aspect-square rounded-lg overflow-hidden bg-white mb-4">
                <img alt={name} className="w-full h-full object-cover" src={img} />
              </div>
              <p className="text-xs font-bold text-tertiary mb-1 uppercase tracking-widest">{cat}</p>
              <h3 className="font-bold text-lg mb-2">{name}</h3>
              <p className="text-primary font-extrabold text-xl">{price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-32 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <h2 className="text-4xl font-headline font-bold mb-6">Avaliações</h2>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-6xl font-headline font-extrabold text-primary">4.9</span>
            <div>
              <div className="flex text-tertiary">
                {[1,2,3,4].map(i => (
                  <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
              </div>
              <p className="text-on-surface-variant font-medium">Baseado em 142 reviews</p>
            </div>
          </div>
          <div className="space-y-3">
            {[{ stars: 5, pct: '92%', w: 'w-[92%]' }, { stars: 4, pct: '6%', w: 'w-[6%]' }, { stars: 3, pct: '2%', w: 'w-[2%]' }].map(({ stars, pct, w }) => (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm font-bold w-4">{stars}</span>
                <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden">
                  <div className={`h-full bg-primary ${w}`} />
                </div>
                <span className="text-sm text-on-surface-variant">{pct}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-8 space-y-8">
          {reviews.map(({ name, city, rating, date, text }) => (
            <div key={name} className="bg-surface-container-low p-8 rounded-xl">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-on-background">{name}</h4>
                  <p className="text-sm text-on-surface-variant">{city} · {date}</p>
                </div>
                <div className="flex text-tertiary">
                  {Array.from({ length: rating }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
              </div>
              <p className="text-on-surface-variant italic">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
