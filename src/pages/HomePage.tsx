import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[870px] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Modern minimalist living room with large windows, soft natural light"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNnE8My4am8Y4Bxtnx9SftQ00YX7ywebUEjdcziS4EF6LslaaKEgiLa0dYZTbWgJGNreftBwgRoD2bMeb5OZQLgEGIlVn61sK-t43Zb1og9LKHXOHyxZDxCB9sK6RIPvZWL9RQM0mrmL3cv2fmJ1ZspJ2pQOZVi7WIlTvESeFu7leGGR7bbbQHSHgln1L1sIFen3bg8P_RqHhOe6xw5abnb-Sjy6NkO1CZY-KJuXpqp9vdtqKGLbwpd-qloXziHjVaReIg29_3jpYG"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-2xl space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full bg-tertiary-container text-on-tertiary-container text-xs font-bold uppercase tracking-widest">
              Bravir: 50 Anos de Qualidade
            </div>
            <h1 className="text-6xl md:text-7xl font-headline font-extrabold text-on-background leading-tight tracking-tight">
              A casa que <span className="text-primary italic">cheira bem</span> começa aqui.
            </h1>
            <p className="text-lg text-on-surface-variant max-w-lg font-medium leading-relaxed">
              Proteção natural e aroma revigorante para todos os cantos do seu lar. A única cânfora refinada do Brasil.
            </p>
            <div className="pt-4">
              <Link
                to="/loja"
                className="px-10 py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold rounded-xl shadow-xl shadow-primary/10 hover:opacity-90 active:scale-[0.98] transition-all text-lg inline-flex items-center gap-3"
              >
                Comprar agora
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-surface-container-low py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: 'public', label: '100% Brasileira' },
              { icon: 'history_edu', label: '50+ anos de mercado' },
              { icon: 'verified', label: 'Única cânfora refinada' },
              { icon: 'local_shipping', label: 'Frete grátis R$150+' },
            ].map(({ icon, label }) => (
              <div key={label} className="flex flex-col items-center text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">{icon}</span>
                </div>
                <p className="font-bold text-sm text-on-surface uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-headline font-bold text-on-background">Cuidado Natural e Prático</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto">
              Proteja sua casa em três passos simples com a força da Bendita Cânfora.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: 'inventory_2', step: 1, title: 'Coloque no ambiente', desc: 'Posicione as pastilhas ou spray nos armários, gavetas ou cantos da casa.' },
              { icon: 'air', step: 2, title: 'Age naturalmente', desc: 'A cânfora sublima lentamente, liberando aroma e repelindo insetos indesejados.' },
              { icon: 'security', step: 3, title: 'Protege 24h', desc: 'Seus tecidos e ambientes ficam perfumados e protegidos o dia todo.' },
            ].map(({ icon, step, title, desc }) => (
              <div key={step} className="group text-center space-y-6">
                <div className="relative inline-block">
                  <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <span className="material-symbols-outlined text-4xl text-primary">{icon}</span>
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-tertiary flex items-center justify-center text-on-tertiary font-bold text-sm">
                    {step}
                  </span>
                </div>
                <h3 className="text-xl font-headline font-bold">{title}</h3>
                <p className="text-on-surface-variant">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-8">
          <div className="group relative h-[500px] rounded-xl overflow-hidden shadow-lg">
            <img
              alt="Para a sua Casa"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqY3rpK3MqWx8YEw83FQqphumSBFkX3_hlLsMiwAiEVweV24yu1joWUNRZl0qYbhNC8XDmfyExd6Z-nWLMNxZ10FAIy2s6A2_FY5U7knNHKEO6he4VkOe_-1RzLMf0gReg82IzFZrXxj6yqZ9VtGSSa5FzBzQ3ODgLXt2fpKQ2BCaWCQLnPxH3Osdw175TRxcpQFK_vfT4WxjlHu_eVK3TkgT7rpaA_y5zbUD08k-5k479B1lsuENPJGDNyUXncvF6_15bailoVKsn"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-12 left-12 space-y-4">
              <h3 className="text-4xl font-headline font-extrabold text-white">Para a sua Casa</h3>
              <p className="text-white/80 max-w-xs font-medium">Proteção têxtil e purificação de ambientes com o melhor da natureza.</p>
              <Link to="/loja" className="px-8 py-3 bg-surface-container-lowest text-primary font-bold rounded-xl hover:bg-primary hover:text-on-primary transition-all inline-block">
                Ver Coleção
              </Link>
            </div>
          </div>
          <div className="group relative h-[500px] rounded-xl overflow-hidden shadow-lg">
            <img
              alt="Para o seu Corpo"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2uouoE13wjY23cRxg3NhV35lVFdayfQsjbPtzeXoZBBxeQm3UXtE7l5IwD69-UpjcIoIP9f2GJHIJ9Jeoth9lmUYzaDTVaGr-PA_Ce5rFpmPd_pDPY7EKKbND6s14vyQS2fHvt4m-VN1wqyswundiUfeyFxdOPBYRbyJRQ1twQcR6Sqh1zwdXRuNP9JWaMZWDAVKQImhnNiPCuLccZGr2FIQinj51TLHheoTo6uoElYeQKE2UTwuYeEfBLbv9QFWuFt7u4crOYtsG"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-12 left-12 space-y-4">
              <h3 className="text-4xl font-headline font-extrabold text-white">Para o seu Corpo</h3>
              <p className="text-white/80 max-w-xs font-medium">Alívio muscular e frescor imediato com formulações ricas em cânfora.</p>
              <Link to="/loja" className="px-8 py-3 bg-surface-container-lowest text-primary font-bold rounded-xl hover:bg-primary hover:text-on-primary transition-all inline-block">
                Ver Coleção
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <h2 className="text-4xl font-headline font-bold">Favoritos Bendita</h2>
              <p className="text-on-surface-variant">Os mais escolhidos para transformar o lar.</p>
            </div>
            <Link to="/loja" className="text-tertiary font-bold underline-offset-4 hover:underline flex items-center gap-1">
              Ver loja completa
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm4ABbwpUS88U_b-BxkzwISEmg7eRg9J3fp5H1Zze2t_XXotiRDhRL_JfrXHWKrg7NFTlYxxSHBM6UQyOPEspoMQuVY37TFTpzcX1LPXDWFqydHhuekM3unJOdyz3zMIIMpPXBS6Pzx7x6RThNxsqU8ZznjJ7rRSLkcPJSCS0yhTI6csMooWJ1QkptYrvYf9u0QC_pp6bm5nyx-PpEoNA_pZ1KX2xRIdiGPuebXowflU-ne3L7ABV-L_sHn-TCOyvUxHUAQrwlHm0Z', cat: 'CASA', name: 'Cânfora em Tabletes', price: 'R$ 24,90', rating: '4.9' },
              { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCO7McTnJRQ2OtLAoZI_QHad3xYuN6t_hCKLIlBhSHDo0E_lA881_TzPxRAV-bH_6yQ9z2DTNPM__BVytfIFkwLOfCBStJktcmiasBhh0nL6opHMHtc5KS88Xm2CaeD42wbz_LzGrLqxpnxienAaka5rreyN6HASNGAdi2f0iG32vWwAsbl5ypcmm0LBlYzCa9Q1_Aln9vVOKzgmRynDUmychEMTdD7Itv6-tlRksMtJ2o77D_jrBF4iSM0e6sU9MlYwI4IV5eGzEt', cat: 'AROMAS', name: 'Spray Purificador 200ml', price: 'R$ 42,00', rating: '4.8' },
              { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfca9P-fc9MakL6NRWztytrAmZxpdFwjFzLKyEH9GSdjcXU26xvjzGHpbcJ6SMg6npx0I-yt_RysZrIOVRxVTOLGTWnyPvah49FKfflAXwTcG7ynVUazTncdepyFDAi64pcJP1Bc6raopYcKwjh6Pw66OBnDxlBg_Rf6B9rT8yU-v8zv0xzv2y72Ku361leTzDPhelrOUcRJUogsokAcyuvJjMdMBIhZlw9gpqBu4_NRtiiy_7WZerPGLiPEWbeKPkOdeJgvDNt61A', cat: 'CORPO', name: 'Gel Alívio Muscular', price: 'R$ 38,90', rating: '4.9' },
              { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDs3DKd4PhqBfmUTbX4mloZ2h172jXE6XFNKIP4-nsmaMnge_QTCZ9i3tXBYcU7WCaJMbHxHbFLjjJREO4jbQ-ubmD0aYAD4SD4OQiPUoevmc9QsWgAGO5svZSUkoUMjM4hgn_J64VXtUE2lCRuVRsGZ6BFQFrOScOmyT1X-HxHppieCT7bGxcfLjYNdrK9LV01Lgmg7q4_ckluB_MNhLBd1X_WT6gRyCrjPLYzWRDE3DDNm0UIouzfJqnoQnP-DHVxpwxWCegR8XAf', cat: 'REFIL', name: 'Cânfora Granulada 500g', price: 'R$ 65,00', rating: '4.7' },
            ].map(({ img, cat, name, price, rating }) => (
              <div key={name} className="group bg-surface-container-lowest rounded-lg p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
                <div className="aspect-square rounded-lg overflow-hidden mb-6 bg-surface-container-low">
                  <img alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={img} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-primary tracking-widest uppercase">{cat}</span>
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-tertiary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="text-xs font-bold">{rating}</span>
                    </div>
                  </div>
                  <h3 className="font-headline font-bold text-lg">{name}</h3>
                  <p className="text-primary font-extrabold text-xl">{price}</p>
                  <button className="w-full mt-4 py-3 bg-surface-container-high text-primary font-bold rounded-lg hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-lg">shopping_bag</span>
                    Adicionar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="editorial-grid items-center gap-16">
            <div className="col-span-12 lg:col-span-5 space-y-8">
              <div className="text-8xl font-headline font-extrabold text-primary/10 select-none">+50k</div>
              <h2 className="text-5xl font-headline font-extrabold text-on-background leading-tight">
                Lares brasileiros <span className="text-tertiary">protegidos</span> e perfumados.
              </h2>
              <p className="text-lg text-on-surface-variant font-medium">
                Nossa missão é levar o bem-estar da cânfora refinada para todo o Brasil, mantendo viva uma tradição de 50 anos da Bravir.
              </p>
              <div className="flex gap-4 items-center">
                <div className="flex -space-x-4">
                  {[
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuD3J_roeH-dAMvNxSd1wsqYXAhZGn_7fpjwgr0y0XZK8QcDYO7t0ppaM906STPwEmJ2wgfjFrGIZsPuYM_j-OwYphFAA_Pw6N6g4lLc7yy5I-i4jMYfd5yboEtxOis_ftRmk7E-FFUY6Dtc-Y-glKKh1Fn9gbTnxF5iiXywuNd_6CcEPUFjmQG2dl0Z2K2XhRwA3_rS7GGHm2Avzr_VwHue9QBqcrMSAWolGbeGUQIM4xdbRQOyGrDMfxg1T0861AaDPUd0O8OUbUlc',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuAELKhxP7-OdUnEUKyI7wGFFopVfjpP9zuD9bdv1pS0tferl8l0RUU44x8QM52l62R33Jx8XWHA198ONzpsSaGOdgOA12Ec3En2qw1mFEgNuN3rF05-HXS8QJrNK2QbE9E2qWpOMaqekFEuVjDhiBU3O5dmMcHMcNiAsixSkd5esDgpgfWTca5FWXZY1xNWzuQ1oo2tsN9yG6EveHeKLOjBIQDCuufi83EJw7LWXM0i5rInnnZcNVbjkQbUROq24xdOUeAzlbPJKAaO',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuDKjI8OtF_fEZBb03o-tYuRwynXNJfMRbgD6R8RfVWvXcRoyPY2EXssFtuUwyTLCFtaV9M6vQ1c7d_NjiU57-5yFiSZEvYxTtJo8a5BARem69DCRE984JSYlPLsfv-8_OX97rQWuhl_3f3-8LgdZTKh2lTea9Lmw3NCGQ_IjFkAEoEj3yI0VRs0-KNRw4LZG-WSzcDKgj-uYZjjz55DPjI4aCWX26jlnogTAlzyv0qVmHnoC4ucBc-6RSGF3WqgjrOOWWM6S7l8hay1',
                  ].map((src, i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-surface bg-surface-container-high overflow-hidden">
                      <img alt={`User ${i + 1}`} src={src} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <span key={i} className="material-symbols-outlined text-tertiary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <p className="text-xs font-bold text-on-surface-variant">4.9/5 estrelas na Shopee e Mercado Livre</p>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 grid md:grid-cols-2 gap-6 pt-12">
              <div className="space-y-6">
                <div className="bg-surface-container-low p-8 rounded-xl space-y-4 shadow-sm">
                  <p className="italic text-on-surface-variant">"O cheiro de limpeza que fica no guarda-roupa é maravilhoso. Acabou o cheiro de mofo em poucos dias. Não troco mais por naftalina!"</p>
                  <div className="font-bold text-primary">— Mariana S., Curitiba</div>
                </div>
                <div className="bg-surface-container-low p-8 rounded-xl space-y-4 shadow-sm translate-x-4">
                  <p className="italic text-on-surface-variant">"Uso o spray no quarto antes de dormir. O frescor da cânfora ajuda muito no relaxamento. Produto de altíssima qualidade."</p>
                  <div className="font-bold text-primary">— Carlos T., São Paulo</div>
                </div>
              </div>
              <div className="pt-12">
                <div className="bg-surface-container-low p-8 rounded-xl space-y-4 shadow-sm">
                  <p className="italic text-on-surface-variant">"Finalmente encontrei cânfora refinada de verdade. É visível a pureza das pastilhas. A embalagem é linda e o efeito é rápido."</p>
                  <div className="font-bold text-primary">— Lucia M., Rio de Janeiro</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison CTA */}
      <section className="py-24 bg-primary text-on-primary rounded-[3rem] mx-8 my-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-container opacity-10 rounded-l-full translate-x-1/2" />
        <div className="max-w-5xl mx-auto px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-headline font-bold">Por que Bendita Cânfora?</h2>
            <p className="text-on-primary/70">A escolha consciente para quem busca proteção sem toxinas.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: 'eco', title: '100% Natural', desc: 'Derivada da planta Cinnamomum camphora, sem sínteses químicas agressivas.' },
              { icon: 'verified', title: 'Pureza Refinada', desc: 'Único produtor de cânfora refinada do Brasil com padrão farmacêutico.' },
              { icon: 'history_edu', title: '50 Anos de Tradição', desc: 'A Bravir é sinônimo de qualidade e confiança no mercado brasileiro.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="p-8 rounded-xl bg-white/10 space-y-4">
                <span className="material-symbols-outlined text-4xl text-primary-fixed">{icon}</span>
                <h3 className="font-headline font-bold text-xl">{title}</h3>
                <p className="text-on-primary/70 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/loja"
              className="px-12 py-5 bg-surface text-primary font-bold rounded-xl hover:bg-surface-container-low transition-all text-lg inline-flex items-center gap-3"
            >
              Explorar produtos
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
