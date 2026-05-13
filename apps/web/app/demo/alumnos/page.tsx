import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Clientes() {
  let data: any = { students: [] };
  try { data = await api('/admin-api/students'); } catch {}
  const students = data.students || [];

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-2">Clientes recurrentes</h1>
      <p className="text-brand-400 mb-6 text-sm">Historial y fechas guardadas por cliente. El bot los reconoce y les recuerda cumples y aniversarios.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {students.map((s: any) => {
          const pct = (s.clasesTotales + s.clasesTomadas) ? Math.round((s.clasesTomadas / Math.max(s.clasesTomadas + 2, 10)) * 100) : 0;
          return (
            <div key={s.id} className="bg-brand-800 rounded-2xl border border-brand-600 p-5 hover:border-accent-600 transition">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-lg font-black text-white">{s.nombre}</div>
                  <div className="text-xs text-brand-400 mt-0.5">{s.phone}</div>
                </div>
                <span className={`px-2 py-1 rounded text-[11px] font-bold uppercase ${s.vehiculo === 'cliente-vip' ? 'bg-accent-600 text-white' : 'bg-brand-700 text-brand-200'}`}>
                  {s.vehiculo === 'cliente-vip' ? 'VIP' : 'Cliente'}
                </span>
              </div>
              <div className="text-sm text-brand-200 mb-2">{s.paqueteNombre}</div>
              <div className="flex justify-between text-xs text-brand-400 mb-1">
                <span>{s.clasesTomadas} pedido{s.clasesTomadas !== 1 ? 's' : ''} · {s.clasesTotales} fecha{s.clasesTotales !== 1 ? 's' : ''} guardada{s.clasesTotales !== 1 ? 's' : ''}</span>
                <span className="font-mono">{pct}%</span>
              </div>
              <div className="h-2 bg-brand-700 rounded-full overflow-hidden">
                <div className="h-full bg-accent-600" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="bg-brand-900 rounded-lg p-2 border border-brand-700">
                  <div className="text-brand-400 uppercase text-[10px] font-bold">Proxima entrega</div>
                  <div className="text-brand-100 mt-0.5">
                    {s.proximaFecha ? new Date(s.proximaFecha).toLocaleString('es-AR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'}
                  </div>
                </div>
                <div className="bg-brand-900 rounded-lg p-2 border border-brand-700">
                  <div className="text-brand-400 uppercase text-[10px] font-bold">Proxima fecha guardada</div>
                  <div className="text-brand-100 mt-0.5">
                    {s.examenAgendado ? new Date(s.examenAgendado).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' }) : '—'}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {!students.length && <div className="text-brand-400 text-sm">No hay clientes recurrentes aun.</div>}
      </div>
    </div>
  );
}
