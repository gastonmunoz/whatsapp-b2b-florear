import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Configuracion() {
  let data: any = { tenant: null };
  try { data = await api('/admin-api/config'); } catch {}
  const t = data.tenant;
  if (!t) return <div className="text-brand-400">Sin datos de configuracion.</div>;

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-2">Configuracion</h1>
      <p className="text-sm text-brand-400 mb-8">Solo lectura en MVP. En version vendible: editable y persistido en Supabase.</p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Section title="La escuela">
          <Field k="Nombre" v={t.nombre} />
          <Field k="Zona" v={t.zona} />
          <Field k="Direccion" v={t.direccion} />
          <Field k="Telefono" v={t.telefono} />
          <Field k="Horarios" v={t.horarios} />
          <Field k="Centro licencias" v={t.ciudadLicencia} />
          <Field k="Zonas que cubrimos" v={(t.zonasCubiertas || []).join(', ')} />
          <Field k="Formas de pago" v={t.formasDePago} />
          <Field k="Politica de senas" v={t.politicaSenya} />
        </Section>

        <Section title="Instructores">
          {(t.instructores || []).map((m: any) => (
            <div key={m.id} className="py-2 border-b border-brand-700 last:border-0">
              <div className="font-bold text-white">{m.nombre}</div>
              <div className="text-xs text-brand-400 mt-0.5">{(m.vehiculos || []).join(', ')}</div>
              <div className="text-[11px] text-brand-500">Zonas: {(m.zonas || []).join(', ')}</div>
            </div>
          ))}
        </Section>

        <Section title="Paquetes y precios">
          <table className="w-full text-sm">
            <tbody>
              {(t.paquetes || []).map((p: any) => (
                <tr key={p.id} className="border-b border-brand-700 last:border-0">
                  <td className="py-2 pr-3 text-brand-200">
                    <div className="font-semibold">{p.nombre}</div>
                    <div className="text-xs text-brand-400">{p.cantidadClases} clase{p.cantidadClases > 1 ? 's' : ''} de {p.duracionClaseMin}min · {p.vehiculo}</div>
                  </td>
                  <td className="py-2 text-white font-black text-right whitespace-nowrap">
                    ARS {p.precio.toLocaleString('es-AR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-brand-800 p-6 rounded-2xl border border-brand-600">
      <h2 className="font-black text-white mb-4 uppercase text-sm tracking-wide">{title}</h2>
      {children}
    </div>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div className="py-2 border-b border-brand-700 last:border-0">
      <div className="text-xs uppercase tracking-wide text-brand-400 font-bold">{k}</div>
      <div className="text-brand-100">{v}</div>
    </div>
  );
}
