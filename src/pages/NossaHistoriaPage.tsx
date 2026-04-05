import { Link } from 'react-router-dom'

export default function NossaHistoriaPage() {
  return (
    <main className="pt-16 bg-surface">
      {/* Hero */}
      <section className="relative h-[870px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="Macro close-up of pure white camphor crystals"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC94mUcmXeM7AWNerp8h_D4S7vNxek2gsyYXyg637VkuStfciZ4yBicmH8Y8qyiBQt1a1Q5qKr4Ur5V2cpwP7dCSLpEim56EmRPfKEfZAfjIFrbr80rfODHU4slrMwOe3m2kzdOLiYFFXkvwbWGBE_2mwGTTonnNyb_917hWGOym9YwkFfPGIfBk4Sv7WHYCNTo1-IYG1bns4nzFuSoj6CYgufMSbC3PvcU4P9bK6-KbeCdJAswu9Uezdi-caMlWHLqc4i8pgD1pkRU"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-2xl">
            <span className="bg-tertiary-container text-on-tertiary-container px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">
              Bravir: 50 Anos de Qualidade
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold font-headline text-on-background leading-tight mb-6">
              Nossa História: Da Planta Milenar para o Seu Lar
            </h1>
            <p className="text-xl text-on-surface-variant font-body mb-8 leading-relaxed max-w-lg">
              Descubra como transformamos a sabedoria ancestral da natureza em pureza farmacêutica para o seu bem-estar diário.
            </p>
            <a
              href="#story"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl font-bold shadow-xl hover:scale-105 transition-transform"
            >
              Conheça nossa jornada
              <span className="material-symbols-outlined ml-2">arrow_downward</span>
            </a>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 bg-surface-container-low" id="story">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="aspect-square rounded-xl overflow-hidden shadow-2xl">
                <img
                  className="w-full h-full object-cover"
                  alt="Laboratório brasileiro vintage anos 70"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd5q5BgAXatpmeBQ9f6-wMl0jUiGlLswEPs1M1NhAxx2HK3eO6380KPwkZN-LMSEhvvg--ztoI4hserfHo6bRZd6gThX-_DLNvhgWoS2m0oe_m3cTG0BwGo40V9vJXHMgUYfAJ4YXil996IP9pp_SQCVPJfIy19IRY9cNFKYAjoxEu74t1px4ximDq_x9_8Ro8Q3HTo6tlfbWJiNIzBpXbLvAJ8Boc-r2DcsaW8fMFq0nNJRL7WkbKv4dSux3jeZHklQAAf-lswa0A"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-xl overflow-hidden border-8 border-surface shadow-xl hidden md:block">
                <img
                  className="w-full h-full object-cover"
                  alt="Laboratório moderno"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHdiVB0rcAwQF6rY3NrNw-nTzNWTDJN3MOxuimgpbd-df7PcIzOpmrR_AwytIm1CwNDqiEXEzOsA7gPgsgVQILqVN8VEzXNhwqYTO6nyP7khh8g7rPuoAqu9j8Mgto373lA4piqVWEV6oLr4LrfQj06QdGBABapyibOyVZXaZrMjcRRgmDGTEpRXVg5eRodaPoYarJ2j-G6kHo_BffTfK7q9C5EUhzDHsZyWXQGS7_zZiO0TL7f1JfLCdyo58jGVbL4BIIkgs6WOxf"
                />
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-4xl font-extrabold font-headline text-primary">Meio Século de Excelência Brasileira</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                A Bravir orgulha-se de ser a única produtora de cânfora refinada no Brasil. Com mais de 50 anos de história, combinamos o rigor farmacêutico com o carinho de uma produção nacional que entende as necessidades das famílias brasileiras.
              </p>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Nossa missão sempre foi clara: levar a pureza da natureza para dentro de casa, garantindo produtos que cuidam não apenas do ambiente, mas das pessoas que nele habitam.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-4">
                {[{ val: '50+', label: 'Anos de Tradição' }, { val: '100%', label: 'Brasileira' }, { val: '+50k', label: 'Lares Atendidos' }, { val: '99.9%', label: 'Pureza Garantida' }].map(({ val, label }) => (
                  <div key={label} className="p-4 bg-surface rounded-xl">
                    <p className="text-3xl font-bold text-primary">{val}</p>
                    <p className="text-sm font-label text-on-surface-variant">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A Magia da Cânfora */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold font-headline text-on-background mb-4">A Magia da Cânfora</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              Do tronco da árvore milenar ao cristal purificado: um processo de paciência e precisão.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: 'nature', step: 'A Árvore Milenar', mt: '', desc: 'A cânfora é extraída do Cinnamomum camphora, uma árvore majestosa que pode viver por centenas de anos, guardando em sua essência propriedades terapêuticas únicas.' },
              { icon: 'science', step: 'Refino Farmacêutico', mt: 'md:mt-12', desc: 'Nosso laboratório aplica rigorosos processos de purificação para isolar os cristais mais puros, eliminando impurezas e garantindo a máxima eficácia e segurança.' },
              { icon: 'home', step: 'Bem-estar em Casa', mt: '', desc: 'O resultado é um produto versátil que refresca, purifica o ar e traz uma sensação de limpeza e acolhimento para todos os cantos do seu lar.' },
            ].map(({ icon, step, mt, desc }) => (
              <div key={step} className={`group bg-surface-container-low p-8 rounded-xl hover:bg-surface-container-high transition-colors ${mt}`}>
                <div className="w-16 h-16 bg-primary-container/20 rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
                </div>
                <h3 className="text-xl font-bold font-headline mb-3 text-primary">{step}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility */}
      <section className="py-24 bg-surface-container-high overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-extrabold font-headline text-on-background mb-8">Padrão Ouro de Confiança</h2>
              <div className="space-y-6">
                {[
                  { icon: 'verified', title: 'Certificação ANVISA', desc: 'Cumprimos as mais rigorosas normas sanitárias para produtos de saúde.' },
                  { icon: 'biotech', title: 'Laboratório de Ponta', desc: 'Análise de lote por lote para garantir 99.9% de pureza em cada cristal.' },
                  { icon: 'workspace_premium', title: 'Herança Bravir', desc: 'A única empresa autorizada e especializada em cânfora refinada no país.' },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-tertiary mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                    <div>
                      <h4 className="font-bold text-on-background">{title}</h4>
                      <p className="text-sm text-on-surface-variant">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img
                  className="rounded-xl shadow-lg w-full"
                  alt="Técnico em laboratório farmacêutico"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpRxwunj_kV-vF4S7AkmhcOtegTQQ4xo8XzuiwKieedt5r7VzINnnw-XD59dSso-SXRoPO2TSMVy-7moH2TZR3tcUpk46JFzLXpP26SgBdpCTMR22JR5CFPZShdbLrSzrUP0nBAx-2Z3rwIkEm1NeaMuI-GLl8gUymPzMGH5RbGzdInXVlpAQDqILllxYxYt1hP2lXsL0xbjqcV1kugcLhiGw0_lfshl8bxC06SkJ1ykue75UY0beFHOBMidO-gHr9KCuLbPkNdHk6"
                />
                <img
                  className="rounded-xl shadow-lg w-full"
                  alt="Estrutura cristalina da cânfora"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiyK4BRgxeptgNP2t_C0WgBz5DGfvfO-VA-_n6yxHnVbNkoUsoE6xfgmp-FRayuqoAEyddLolot75Em41FS7qhYDpNyttjzPFJfub1aMX3IAi8lSsyEnJF8YMaa2y49NkboF3tHigHpE3bQXu_Yq7Gdin5MwNyS5MtSzJas9ZPUQviytAI4QRqRm0Jwal_GZBR3MmvT9Q3wRDC9WYrBrRPkn3kwJcp3_oHm_0XPw5-_iAO3zQ2ad734ZZoz_w8N__aR-ETcp_sGgo2"
                />
              </div>
              <div className="space-y-4">
                <img
                  className="rounded-xl shadow-lg w-full"
                  alt="Cientista analisando extratos botânicos"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAel7Q5caEqscc2SNLeFTTmMLa8NacDMbSsGIJ4DxmT1wX1y_-Y55a-Os_BILqQ6uSq-bAQKLYmIqlJOiAVd5HL68OWXYTu94XCKbVgfEtFPQ6P9Hcf8oeImJkBbohZfgeHFv336eHw1r6scp4wTea80aK5lt3gQ8-q2pzgj-vxUcAwbIhgnxZIfSmv9Lmm1y648XVhOkeafb1pROr_6Jd19XreaRirmJW-btX-27rkkJfpxQLYDt0ZiBj04AYhHE4TP6MjFwDWLLIG"
                />
                <img
                  className="rounded-xl shadow-lg w-full"
                  alt="Linha de produção de produtos naturais"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6IpklbrkHkqpt3vu3ljIBzpwyusLYcyBFCO7BP218-B_7pIGKrNcyBsTVsEapsf6qd6X8-7xrqcx2KFkyCI0T-qIhOriQo-gZLk6QzFK-F3LDXecwPYRUfiZLxfjD8g5JWnVGpqb34zQ96qM5gYo8LKvpogISCCLeqg6LxVHB1Iw45tbRRr1WEZkMiJ_xN47Sb1bzUgPveVxKDyG7c1AnjQ15rpNOrZki8ylSDjD6SkZwiEkxQWCbGTIEujDRiIsREnedLw_oVnK"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-24 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <span className="material-symbols-outlined text-primary-fixed mb-6 block" style={{ fontSize: '4rem' }}>eco</span>
          <h2 className="text-4xl font-extrabold font-headline mb-6">Compromisso com o Amanhã</h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed mb-12 opacity-90">
            Acreditamos que o cuidado com a casa não deve custar o bem-estar do planeta. Por isso, priorizamos ingredientes de origem natural e processos eco-amigáveis em toda a nossa cadeia produtiva, do plantio ao descarte consciente.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Ingredientes Naturais', desc: 'Fórmulas baseadas na botânica milenar.' },
              { title: 'Resíduo Mínimo', desc: 'Processos industriais circulares e limpos.' },
              { title: 'Socialmente Justo', desc: 'Valorização da mão de obra local brasileira.' },
            ].map(({ title, desc }) => (
              <div key={title} className="p-6 border border-white/20 rounded-xl">
                <h4 className="font-bold mb-2">{title}</h4>
                <p className="text-sm opacity-80">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-5xl mx-auto px-8 bg-surface shadow-2xl rounded-[2rem] overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-12 md:p-16">
              <h2 className="text-3xl font-extrabold font-headline text-on-background mb-6">
                Pronto para transformar seu ambiente?
              </h2>
              <p className="text-on-surface-variant mb-10 leading-relaxed">
                Explore a linha completa Bendita Cânfora e descubra a diferença que a pureza refinada faz no seu dia a dia.
              </p>
              <Link
                to="/loja"
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold rounded-xl shadow-xl hover:opacity-90 transition-all"
              >
                Conhecer os produtos
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
            <div className="h-full min-h-[400px] bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover"
                alt="Casa limpa e perfumada"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqY3rpK3MqWx8YEw83FQqphumSBFkX3_hlLsMiwAiEVweV24yu1joWUNRZl0qYbhNC8XDmfyExd6Z-nWLMNxZ10FAIy2s6A2_FY5U7knNHKEO6he4VkOe_-1RzLMf0gReg82IzFZrXxj6yqZ9VtGSSa5FzBzQ3ODgLXt2fpKQ2BCaWCQLnPxH3Osdw175TRxcpQFK_vfT4WxjlHu_eVK3TkgT7rpaA_y5zbUD08k-5k479B1lsuENPJGDNyUXncvF6_15bailoVKsn"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
