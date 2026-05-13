# FloreAR

> Bot WhatsApp B2B para florerias AMBA: toma pedidos, cobra senas por MercadoPago, coordina entregas con el mensajero y te recuerda los cumples de tus clientes recurrentes.

**Vertical target:** Florerias de barrio AMBA (1-3 personas, 50-200 pedidos/mes) que hoy operan con WhatsApp manual + cuaderno + agenda papel.

**Repo:** https://github.com/gastonmunoz/whatsapp-b2b-florear

## Conversacion ejemplo

```
Cliente: hola, queria mandarle un ramo a mi novia manana en palermo
Bot:     Que lindo gesto 🌷 Tenemos:
         • Ramo Clasico 12 Rosas — ARS 28.000
         • Bouquet Premium Peonias — ARS 48.000
         Manana Diego entrega Palermo entre 11 y 12. ¿Cual y a nombre?
Cliente: peonias, para Sofia, Honduras 4823 8B, con tarjeta
Bot:     Anotado. ¿Mensaje para la tarjeta? Te paso link MP (50%) ARS 24.000.
Cliente: "Para mi flor preferida. Te amo, T". Mandame el link
Bot:     Listo! mpago.la/3Hk2Xy ✨ Apenas veo comprobante confirmo entrega.

Cliente: guardame el cumple de mi vieja, 22/05, todos los anos
Bot:     Listo 🌹 Guardado: cumple mama 22/05. Te aviso 3 dias antes con sugerencia.
```

## Stack

- Monorepo (apps/api + apps/web)
- API: Express + TypeScript serverless en Vercel, Anthropic Claude Sonnet 4.5
- Panel admin: Next.js 14 App Router + Tailwind
- State in-memory (Map) — sin DB en MVP

## Setup local

```bash
cd apps/api && npm i && npm run dev   # API en :3001
cd apps/web && npm i && npm run dev   # Web en :3000
```

Configura `NEXT_PUBLIC_API_URL=http://localhost:3001` en apps/web antes de arrancar.

## Endpoints curl

```bash
# health
curl https://[API_URL]/

# probar el bot (sin Kapso)
curl -X POST https://[API_URL]/api/test \
  -H "Content-Type: application/json" \
  -d '{"phone":"+5491150000000","message":"cuanto sale un ramo de peonias"}'

# tomar pedido
curl -X POST https://[API_URL]/api/test \
  -H "Content-Type: application/json" \
  -d '{"phone":"+5491150000000","message":"quiero mandarle un arreglo a mi novia manana en palermo"}'

# admin
curl https://[API_URL]/admin-api/quotes
curl https://[API_URL]/admin-api/lessons
curl https://[API_URL]/admin-api/students
curl https://[API_URL]/admin-api/exams
curl https://[API_URL]/admin-api/metrics
curl https://[API_URL]/admin-api/config
```

## Conectar a Kapso

1. Configurar `KAPSO_WEBHOOK_SECRET` en envs de la API.
2. En el panel de Kapso, registrar webhook URL: `https://[API_URL]/api/webhook`
3. Payload esperado: `{ from, text: { body }, image?: { url }, id }`.

## Variables de entorno

### apps/api
```
ANTHROPIC_API_KEY=sk-ant-...
KAPSO_API_KEY=
KAPSO_WEBHOOK_SECRET=
KAPSO_BASE_URL=https://api.kapso.io
ALLOWED_ORIGINS=http://localhost:3000,https://[WEB_URL]
NODE_ENV=production
```

### apps/web
```
NEXT_PUBLIC_API_URL=https://[API_URL]
```

## Estado del MVP

- Sin DB, multi-tenant ni auth.
- Single tenant demo (Floreria La Camelia, Palermo CABA) precargado con pedidos, entregas, clientes recurrentes, fechas guardadas y conversaciones de muestra.
- State en memoria — se reinicia con cold starts.
- Vision de comprobantes: mock funcional (TODO V2 con vision real).
- MercadoPago: links mock. TODO V2: integracion real con webhook de confirmacion.
- Para version vendible: Supabase + auth + multi-floreria + MP real + asignacion mensajero por zona.

## Para vender este bot

- **ICP**: dueno-florista de barrio AMBA con 1-3 personas, recibe 80-150 mensajes/dia entre semana y 300+ en fechas pico (Dia Madre, San Valentin, Cumples). Hoy contesta entre arreglo y arreglo o pierde pedidos.
- **Pitch en 1 linea**: "Toma pedidos, cobra senas y te avisa el cumple de la mama del cliente todos los anos. Vos haces ramos, el bot vende."
- **ROI claro**: a ARS 55k/mes (Florecer), si recupera 2 pedidos perdidos/mes (avg ARS 35k = ARS 70k) se paga 1.3x. En Dia de la Madre se paga el ano entero.
- **Diferencial**: unico bot vertical-specific con catalogo florista precargado, tono argentino calido, MP embebido y guardado de fechas recurrentes (la killer feature: cliente vuelve solo cada ano).
