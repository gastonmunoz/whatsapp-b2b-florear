import Link from 'next/link';

export const dynamic = 'force-dynamic';

const tiers = [
  { name: 'Brote', priceArs: '29.000', features: ['1 numero WhatsApp', '200 conversaciones/mes', 'Catalogo y precios', 'Toma de pedidos', 'Panel admin basico'] },
  { name: 'Florecer', priceArs: '55.000', highlight: true, features: ['1 numero WhatsApp', '700 conversaciones/mes', 'Cobro sena 50% MercadoPago', 'Coordinacion entrega + mensajero', 'Fechas recurrentes guardadas (cumples, aniv, dia madre)', 'Recordatorios automaticos 3 dias antes'] },
  { name: 'Jardin', priceArs: '95.000', features: ['Conversaciones ilimitadas', 'Multi-sucursal', 'Catalogo custom + fotos', 'Integracion con TiendaNube / Mercado Shops', 'Branding personalizado', 'Soporte prioritario fechas pico (Madre, S.Valentin)'] },
];

export default function Landing() {
  return (
    <main className="min-h-screen bg-brand-900">
      <header className="border-b border-brand-700 bg-brand-900">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-accent-600 flex items-center justify-center text-white font-black text-xl">F</div>
            <span className="font-black text-xl text-white tracking-wide">FloreAR</span>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#como-funciona" className="text-brand-300 hover:text-accent-400">Como funciona</a>
            <a href="#precios" className="text-brand-300 hover:text-accent-400">Precios</a>
            <Link href="/demo" className="px-4 py-2 rounded-lg bg-accent-600 text-white font-bold hover:bg-accent-500 transition">Ver demo en vivo</Link>
          </nav>
        </div>
      </header>

      <section className="bg-brand-900 text-brand-50">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-accent-600 text-white text-xs font-bold mb-4 uppercase tracking-wider">B2B SaaS · Florerias AMBA</span>
            <h1 className="text-5xl font-black leading-tight text-white">
              El bot que atiende el WhatsApp de la floreria <span className="text-accent-400">mientras vos armas los ramos.</span>
            </h1>
            <p className="mt-5 text-lg text-brand-300">
              Toma pedidos, manda el link de sena por MercadoPago, coordina la entrega con el mensajero y le recuerda al cliente el cumple de la mujer todos los años. Vos te dedicas a las flores — el bot, al WhatsApp.
            </p>
            <div className="mt-8 flex gap-3 flex-wrap">
              <Link href="/demo" className="px-5 py-3 rounded-lg bg-accent-600 text-white font-bold hover:bg-accent-500 transition shadow-lg">
                Ver demo del panel
              </Link>
              <a href="#precios" className="px-5 py-3 rounded-lg border-2 border-accent-600 text-accent-400 hover:bg-accent-600 hover:text-white font-semibold transition">Ver precios</a>
            </div>
            <div className="mt-6 text-sm text-brand-400">
              ✓ 30 dias gratis  ·  ✓ Setup en 1 hora con tu catalogo  ·  ✓ Sin permanencia
            </div>
          </div>
          <div className="bg-brand-800 text-brand-50 rounded-2xl shadow-2xl p-6 border border-brand-600">
            <div className="text-xs uppercase tracking-wider text-brand-400 font-bold mb-2">Conversacion real</div>
            <div className="space-y-3 text-sm">
              <Bubble side="user">hola, queria mandarle un ramo a mi novia manana, vive en palermo</Bubble>
              <Bubble side="bot">Que lindo gesto 🌷 Tenemos Bouquet Peonias ARS 48.000 o Ramo Clasico 12 Rosas ARS 28.000. Manana Diego entrega en Palermo entre 11 y 12. ¿Cual y a nombre de quien?</Bubble>
              <Bubble side="user">el de peonias, para Sofia, Honduras 4823 8B, con tarjeta</Bubble>
              <Bubble side="bot">Anotado. ¿Mensaje para la tarjeta? Te paso link de sena (50%) ARS 24.000 por MercadoPago y reservamos el horario.</Bubble>
              <Bubble side="user">"Para mi flor preferida. Te amo, T". Mandame el link</Bubble>
              <Bubble side="bot">Listo! mpago.la/3Hk2Xy ✨ Apenas veo el comprobante confirmo entrega manana 11-12hs.</Bubble>
            </div>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-20 bg-brand-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-black text-white text-center">Lo que el bot resuelve solo</h2>
          <p className="text-center text-brand-300 mt-3 max-w-2xl mx-auto">El 80% de los mensajes que te explotan el WhatsApp entre Dia de la Madre y San Valentin.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { t: 'Catalogo y precios', d: '"Cuanto sale un ramo lindo para regalar?" → bot tira opciones del catalogo con precios y descripciones. Sin que abandones el florero.' },
              { t: 'Toma de pedido completo', d: 'Producto, destinatario, direccion, fecha/horario, mensaje para la tarjeta. Genera link MercadoPago por el 50% y reserva el horario.' },
              { t: 'Fechas recurrentes', d: 'Cliente: "guardame el cumple de mi mama 22/05". Bot le recuerda 3 dias antes con sugerencia de producto. Pedido aparece solo, todos los años.' },
              { t: 'Estado del envio', d: '"Ya salio mi pedido?" → bot responde con mensajero asignado, zona y ETA. Sin que pares de armar el arreglo.' },
              { t: 'Reagendamiento', d: 'Cliente cambia hora con +4hs → bot reprograma. Con menos avisa que pierde la sena (politica del local). Sin discusiones.' },
              { t: 'Escalado inteligente', d: 'Quejas (flores marchitas, no llego, cobro mal), coronas funebres con sensibilidad → el bot detecta y te avisa a vos. Lo simple lo resuelve solo.' },
            ].map(c => (
              <div key={c.t} className="p-6 rounded-2xl border border-brand-600 bg-brand-900 hover:border-accent-600 transition">
                <div className="text-white font-black mb-2 uppercase tracking-wide">{c.t}</div>
                <div className="text-sm text-brand-300 leading-relaxed">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="precios" className="py-20 bg-brand-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-black text-white text-center">Precios simples</h2>
          <p className="text-center text-brand-300 mt-3">Por mes, por floreria. Sin permanencia. Lo cancelas cuando quieras.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {tiers.map(t => (
              <div key={t.name} className={`p-7 rounded-2xl bg-brand-800 border ${t.highlight ? 'border-accent-600 ring-1 ring-accent-600 shadow-2xl' : 'border-brand-600'}`}>
                {t.highlight && <div className="text-xs font-black text-white bg-accent-600 inline-block px-2 py-1 rounded mb-2">MAS ELEGIDO</div>}
                <div className="text-2xl font-black text-white uppercase">{t.name}</div>
                <div className="mt-3 text-3xl font-black text-white">ARS {t.priceArs}<span className="text-sm font-normal text-brand-400">/mes</span></div>
                <ul className="mt-5 space-y-2 text-sm text-brand-200">
                  {t.features.map(f => <li key={f} className="flex gap-2"><span className="text-accent-400 font-black">✓</span>{f}</li>)}
                </ul>
                <Link href="/demo" className={`mt-6 block text-center px-4 py-2 rounded-lg font-bold transition ${t.highlight ? 'bg-accent-600 text-white hover:bg-accent-500' : 'border border-brand-500 text-brand-200 hover:bg-brand-700'}`}>
                  Ver demo
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-brand-400 text-sm mt-8">+ Setup: ARS 35.000 (cargamos catalogo, fotos, zonas). + 1% sobre cobros embebidos por MercadoPago.</p>
        </div>
      </section>

      <footer className="py-10 border-t border-brand-700 bg-brand-900 text-brand-400">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-sm">
          <div>FloreAR · Bot WhatsApp B2B para florerias AMBA</div>
          <Link href="/demo" className="font-bold text-accent-400 hover:underline">Ver panel demo</Link>
        </div>
      </footer>
    </main>
  );
}

function Bubble({ side, children }: { side: 'user' | 'bot'; children: React.ReactNode }) {
  if (side === 'user') {
    return (
      <div className="flex justify-end">
        <div className="bg-accent-600 text-white px-4 py-2 rounded-2xl rounded-br-sm max-w-[80%] font-medium whitespace-pre-line">{children}</div>
      </div>
    );
  }
  return (
    <div className="flex justify-start">
      <div className="bg-brand-700 text-brand-100 px-4 py-2 rounded-2xl rounded-bl-sm max-w-[80%] border border-brand-600 whitespace-pre-line">{children}</div>
    </div>
  );
}
