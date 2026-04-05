import { useState } from 'react'
import { Link } from 'react-router-dom'

const products = [
  {
    id: 1,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm4ABbwpUS88U_b-BxkzwISEmg7eRg9J3fp5H1Zze2t_XXotiRDhRL_JfrXHWKrg7NFTlYxxSHBM6UQyOPEspoMQuVY37TFTpzcX1LPXDWFqydHhuekM3unJOdyz3zMIIMpPXBS6Pzx7x6RThNxsqU8ZznjJ7rRSLkcPJSCS0yhTI6csMooWJ1QkptYrvYf9u0QC_pp6bm5nyx-PpEoNA_pZ1KX2xRIdiGPuebXowflU-ne3L7ABV-L_sHn-TCOyvUxHUAQrwlHm0Z',
    cat: 'CASA',
    name: 'Pastilhas de Cânfora Refinada - 200g',
    price: 'R$ 32,90',
    oldPrice: 'R$ 39,90',
    rating: '4.9',
    reviews: 142,
    slug: '/produto/pastilhas-canfora-200g',
  },
  {
    id: 2,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCO7McTnJRQ2OtLAoZI_QHad3xYuN6t_hCKLIlBhSHDo0E_lA881_TzPxRAV-bH_6yQ9z2DTNPM__BVytfIFkwLOfCBStJktcmiasBhh0nL6opHMHtc5KS88Xm2CaeD42wbz_LzGrLqxpnxienAaka5rreyN6HASNGAdi2f0iG32vWwAsbl5ypcmm0LBlYzCa9Q1_Aln9vVOKzgmRynDUmychEMTdD7Itv6-tlRksMtJ2o77D_jrBF4iSM0e6sU9MlYwI4IV5eGzEt',
    cat: 'AROMAS',
    name: 'Spray Purificador de Ambientes 200ml',
    price: 'R$ 42,00',
    rating: '4.8',
    reviews: 89,
    slug: '/loja',
  },
  {
    id: 3,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfca9P-fc9MakL6NRWztytrAmZxpdFwjFzLKyEH9GSdjcXU26xvjzGHpbcJ6SMg6npx0I-yt_RysZrIOVRxVTOLGTWnyPvah49FKfflAXwTcG7ynVUazTncdepyFDAi64pcJP1Bc6raopYcKwjh6Pw66OBnDxlBg_Rf6B9rT8yU-v8zv0xzv2y72Ku361leTzDPhelrOUcRJUogsokAcyuvJjMdMBIhZlw9gpqBu4_NRtiiy_7WZerPGLiPEWbeKPkOdeJgvDNt61A',
    cat: 'CORPO',
    name: 'Gel Alívio Muscular com Cânfora',
    price: 'R$ 38,90',
    rating: '4.9',
    reviews: 207,
    slug: '/loja',
  },
  {
    id: 4,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDs3DKd4PhqBfmUTbX4mloZ2h172jXE6XFNKIP4-nsmaMnge_QTCZ9i3tXBYcU7WCaJMbHxHbFLjjJREO4jbQ-ubmD0aYAD4SD4OQiPUoevmc9QsWgAGO5svZSUkoUMjM4hgn_J64VXtUE2lCRuVRsGZ6BFQFrOScOmyT1X-HxHppieCT7bGxcfLjYNdrK9LV01Lgmg7q4_ckluB_MNhLBd1X_WT6gRyCrjPLYzWRDE3DDNm0UIouzfJqnoQnP-DHVxpwxWCegR8XAf',
    cat: 'REFIL',
    name: 'Cânfora Granulada Premium 500g',
    price: 'R$ 65,00',
    rating: '4.7',
    reviews: 53,
    slug: '/loja',
  },
  {
    id: 5,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzmJfYojhQem0wAaKzIlOepnv2esiVM9mMRP5jNRjFQcIbvopFVgZ6ghyQBcFR0hw1zXzInYCD9MOxEJildrEOee0uXMMxbl2ruJlLOCVYwU7oXNn8OE1W8k5WRu85nli4tjQZCScNUNkzyw-V5HNpTmWUVUGkTBrT6XX_T4vuuOHeyNuEX1-glYfehwP8NlB2puJeLfab254Kf36enLMZnlf8kV5rb9g5_Nio1-YFdXhz6pQPdaemoIhdiK7CwUKDfNW3V759ds5p',
    cat: 'CORPO',
    name: 'Gel Corporal Relaxante Cânfora',
    price: 'R$ 45,90',
    rating: '4.8',
    reviews: 61,
    slug: '/loja',
  },
  {
    id: 6,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqqKHyqfPRgyvZZLyE3vVDVVPn-pAQ9ibianQRX8xtGag8kDk7EIgnNsyPnuUrVDQa9U3K4SWOl-GFoucLgjgEpmaZYJyseWXR3tmx_FLwNZqsFvEBjUd32iw5DD6biTYc6nMHRxvTpmetj9xPssDwzqINMANKhOEMerMS6EPvWp-3sDMyL54xm799qB6pGe0gSgECr-x81tvZGNxAWtEEMc9Io3yoTppxoq_IkonmP9YJKS3rbCukS0HLsRKtrgBFRjZYZvms50h6',
    cat: 'REFIL',
    name: 'Refil Pastilhas — Pack Econômico',
    price: 'R$ 58,00',
    rating: '4.7',
    reviews: 38,
    slug: '/loja',
  },
  {
    id: 7,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4Gz25xtLnZ3f3QiLsfB674XNZdBVLuwR8fAcLXdDdYqNYO0k04fHRwwPy3jc8vLp4TeL9KqfLz11xjeEZ6DUfAF1Nu3nItS44EWzvVyhtNSPnIC8aiEqlSZV7hzPKDUg16Nm7phuISAlOetS53-j0Mm3-iMaTsm-s3JfBdvxoLj7CeXAAwKJKws1IPdii2vTGaUAM5W9TXeuoHa5nD_-P-s7fJHqtoQidSQhBB9lFCh8R7_0uSADNDUOzgZbZjTfEVVQDPFE3gqhO',
    cat: 'CASA',
    name: 'Tabletes Concentrados — 50g',
    price: 'R$ 18,90',
    rating: '4.6',
    reviews: 29,
    slug: '/loja',
  },
  {
    id: 8,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm4ABbwpUS88U_b-BxkzwISEmg7eRg9J3fp5H1Zze2t_XXotiRDhRL_JfrXHWKrg7NFTlYxxSHBM6UQyOPEspoMQuVY37TFTpzcX1LPXDWFqydHhuekM3unJOdyz3zMIIMpPXBS6Pzx7x6RThNxsqU8ZznjJ7rRSLkcPJSCS0yhTI6csMooWJ1QkptYrvYf9u0QC_pp6bm5nyx-PpEoNA_pZ1KX2xRIdiGPuebXowflU-ne3L7ABV-L_sHn-TCOyvUxHUAQrwlHm0Z',
    cat: 'CASA',
    name: 'Kit Proteção Casa Completo',
    price: 'R$ 89,90',
    oldPrice: 'R$ 110,00',
    rating: '5.0',
    reviews: 17,
    slug: '/loja',
  },
]

const categories = ['Todos', 'CASA', 'AROMAS', 'CORPO', 'REFIL']

export default function LojaPage() {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filtered = activeCategory === 'Todos'
    ? products
    : products.filter(p => p.cat === activeCategory)

  return (
    <main className="pt-24 pb-16 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full bg-tertiary-container text-on-tertiary-container text-xs font-bold uppercase tracking-widest mb-4">
            Bravir: 50 Anos de Qualidade
          </div>
          <h1 className="text-5xl font-headline font-extrabold text-on-background mb-4">Nossa Loja</h1>
          <p className="text-on-surface-variant text-lg max-w-xl">
            Descubra a linha completa Bendita Cânfora — proteção natural e bem-estar para toda a sua casa.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-3 mb-12 overflow-x-auto no-scrollbar pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-on-primary shadow-lg shadow-primary/20'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map(product => (
            <div key={product.id} className="group bg-surface-container-lowest rounded-lg p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
              <Link to={product.slug}>
                <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-surface-container-low">
                  <img
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src={product.img}
                  />
                </div>
              </Link>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">{product.cat}</span>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-tertiary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-xs font-bold">{product.rating}</span>
                    <span className="text-xs text-on-surface-variant">({product.reviews})</span>
                  </div>
                </div>
                <Link to={product.slug}>
                  <h3 className="font-headline font-bold text-base hover:text-primary transition-colors">{product.name}</h3>
                </Link>
                <div className="flex items-baseline gap-2">
                  <p className="text-primary font-extrabold text-xl">{product.price}</p>
                  {product.oldPrice && <p className="text-on-surface-variant line-through text-sm">{product.oldPrice}</p>}
                </div>
                <button className="w-full mt-3 py-3 bg-surface-container-high text-primary font-bold rounded-lg hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-lg">shopping_bag</span>
                  Adicionar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
