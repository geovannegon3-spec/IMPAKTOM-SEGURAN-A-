export default function ImpaktomSeguranca() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <header className="bg-gradient-to-r from-black via-zinc-900 to-yellow-900 p-6 border-b border-yellow-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-wide text-yellow-400">
              IMPAKTOM SEGURANÇA 24HORAS
            </h1>
            <p className="text-zinc-300 mt-2">Proteção, monitoramento e segurança profissional.</p>
          </div>

          <a
            href="https://wa.me/5581997090873"
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-5 py-3 rounded-2xl font-bold shadow-xl transition"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,0,0.18),transparent_50%)]"></div>

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Segurança <span className="text-yellow-400">24 horas</span>
            </h2>

            <p className="text-zinc-300 mt-8 text-lg leading-relaxed">
              Empresa especializada em vigilância, monitoramento, proteção patrimonial,
              controle de acesso e soluções completas em segurança privada.
            </p>

            <div className="flex gap-4 mt-10 flex-wrap">
              <a
                href="https://wa.me/5581997090873"
                className="bg-yellow-500 text-black px-7 py-4 rounded-2xl font-bold hover:scale-105 transition"
              >
                Solicitar orçamento
              </a>

              <a
                href="https://instagram.com/impaktomseguranca"
                className="border border-yellow-500 px-7 py-4 rounded-2xl hover:bg-yellow-500 hover:text-black transition"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="bg-zinc-900 border border-yellow-600 rounded-3xl p-8 shadow-2xl">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-black rounded-2xl p-6 border border-zinc-800">
                <h3 className="text-yellow-400 text-4xl font-bold">24h</h3>
                <p className="text-zinc-400 mt-2">Atendimento</p>
              </div>

              <div className="bg-black rounded-2xl p-6 border border-zinc-800">
                <h3 className="text-yellow-400 text-4xl font-bold">100%</h3>
                <p className="text-zinc-400 mt-2">Compromisso</p>
              </div>

              <div className="bg-black rounded-2xl p-6 border border-zinc-800">
                <h3 className="text-yellow-400 text-4xl font-bold">+Segurança</h3>
                <p className="text-zinc-400 mt-2">Proteção patrimonial</p>
              </div>

              <div className="bg-black rounded-2xl p-6 border border-zinc-800">
                <h3 className="text-yellow-400 text-4xl font-bold">Equipe</h3>
                <p className="text-zinc-400 mt-2">Profissional</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-yellow-400">Nossos Serviços</h2>
          <p className="text-zinc-400 mt-4">Soluções completas em segurança e monitoramento.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            'Monitoramento 24 horas',
            'Controle de acesso',
            'Segurança patrimonial',
            'Vigilância privada',
            'Portaria profissional',
            'Atendimento empresarial'
          ].map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-yellow-500 transition"
            >
              <h3 className="text-2xl font-bold text-yellow-400">{item}</h3>
              <p className="text-zinc-400 mt-4">
                Serviço profissional com foco em segurança, confiança e atendimento rápido.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-zinc-950 border-t border-zinc-800 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-yellow-400">
            Atendimento rápido e profissional
          </h2>

          <p className="text-zinc-400 mt-6 text-lg leading-relaxed">
            Entre em contato agora mesmo para solicitar orçamento ou atendimento.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-black rounded-2xl p-6 border border-zinc-800">
              <h3 className="font-bold text-yellow-400 text-xl">Telefone</h3>
              <p className="mt-3 text-zinc-300">(81) 99709-0873</p>
            </div>

            <div className="bg-black rounded-2xl p-6 border border-zinc-800">
              <h3 className="font-bold text-yellow-400 text-xl">E-mail</h3>
              <p className="mt-3 text-zinc-300 break-all">
                impaktomseguranca@gmail.com
              </p>
            </div>

            <div className="bg-black rounded-2xl p-6 border border-zinc-800">
              <h3 className="font-bold text-yellow-400 text-xl">CEP</h3>
              <p className="mt-3 text-zinc-300">53080-000</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 bg-black py-8 text-center text-zinc-500">
        <p>
          © 2026 IMPAKTOM SEGURANÇA 24HORAS LTDA — CNPJ 46.019.900/0001-81
        </p>
      </footer>

      <a
        href="https://wa.me/5581997090873"
        className="fixed bottom-6 right-6 bg-yellow-500 text-black px-6 py-4 rounded-full shadow-2xl font-bold hover:scale-110 transition"
      >
        WhatsApp
      </a>
    </div>
  )
}
