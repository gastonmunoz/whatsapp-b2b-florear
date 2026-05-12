import Link from 'next/link';
import TestBotWidget from '@/components/TestBotWidget';

const nav = [
  { href: '/demo', label: 'Dashboard' },
  { href: '/demo/conversaciones', label: 'Conversaciones' },
  { href: '/demo/cotizaciones', label: 'Paquetes vendidos' },
  { href: '/demo/agenda', label: 'Agenda de clases' },
  { href: '/demo/alumnos', label: 'Alumnos' },
  { href: '/demo/examenes', label: 'Examenes' },
  { href: '/demo/configuracion', label: 'Configuracion' },
  { href: '/demo/metricas', label: 'Metricas' },
];

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-brand-900">
      <aside className="w-64 bg-brand-800 text-brand-100 flex flex-col border-r border-brand-700">
        <div className="p-5 border-b border-brand-700">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-accent-600 flex items-center justify-center text-white font-black">M</div>
            <span className="font-black text-white tracking-wide">ManejAR</span>
          </Link>
          <div className="mt-3 text-xs text-brand-200 font-semibold">Escuela Via Libre</div>
          <div className="text-[10px] text-brand-400">Moron, GBA Oeste · Demo</div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map(n => (
            <Link key={n.href} href={n.href} className="block px-3 py-2 rounded-md text-sm hover:bg-brand-700 hover:text-accent-400 transition text-brand-200">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 text-[11px] text-brand-500 border-t border-brand-700">
          MVP demo · state in-memory
        </div>
      </aside>
      <main className="flex-1 bg-brand-900">
        <div className="p-8 max-w-6xl">{children}</div>
      </main>
      <TestBotWidget />
    </div>
  );
}
