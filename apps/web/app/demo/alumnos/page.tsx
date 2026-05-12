import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Alumnos() {
  let data: any = { students: [] };
  try { data = await api('/admin-api/students'); } catch {}
  const students = data.students || [];

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-2">Alumnos</h1>
      <p className="text-brand-400 mb-6 text-sm">Progreso del paquete de cada alumno. Listo para responder &quot;cuantas clases me quedan?&quot; en 1 segundo.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {students.map((s: any) => {
          const pct = s.clasesTotales ? Math.round((s.clasesTomadas / s.clasesTotales) * 100) : 0;
          return (
            <div key={s.id} className="bg-brand-800 rounded-2xl border border-brand-600 p-5 hover:border-accent-600 transition">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-lg font-black text-white">{s.nombre}</div>
                  <div className="text-xs text-brand-400 mt-0.5">{s.edad} anos · {s.phone}</div>
                </div>
                <span className="px-2 py-1 rounded text-[11px] font-bold bg-brand-700 text-brand-200 uppercase">{s.vehiculo}</span>
              </div>
              <div className="text-sm text-brand-200 mb-2">{s.paqueteNombre}</div>
              <div className="flex justify-between text-xs text-brand-400 mb-1">
                <span>{s.clasesTomadas} / {s.clasesTotales} clases</span>
                <span className="font-mono">{pct}%</span>
              </div>
              <div className="h-2 bg-brand-700 rounded-full overflow-hidden">
                <div className="h-full bg-accent-600" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="bg-brand-900 rounded-lg p-2 border border-brand-700">
                  <div className="text-brand-400 uppercase text-[10px] font-bold">Proxima clase</div>
                  <div className="text-brand-100 mt-0.5">
                    {s.proximaFecha ? new Date(s.proximaFecha).toLocaleString('es-AR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'}
                  </div>
                </div>
                <div className="bg-brand-900 rounded-lg p-2 border border-brand-700">
                  <div className="text-brand-400 uppercase text-[10px] font-bold">Examen agendado</div>
                  <div className="text-brand-100 mt-0.5">
                    {s.examenAgendado ? new Date(s.examenAgendado).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' }) : '—'}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {!students.length && <div className="text-brand-400 text-sm">No hay alumnos activos.</div>}
      </div>
    </div>
  );
}
