# ManejAR

> Bot WhatsApp B2B para escuelas de manejo AMBA: cotiza paquetes, agenda clases, cobra sena por MercadoPago, te avisa cuantas clases le quedan a cada alumno y le recuerda el examen practico.

**Vertical target:** Escuelas de manejo chicas/medianas AMBA (1-8 instructores, 30-150 alumnos activos) que hoy operan con WhatsApp manual + Excel + agenda papel.

**Repo:** https://github.com/gastonmunoz/whatsapp-b2b-manejar-bot

## Conversacion ejemplo

```
Alumno: hola, queria saber los precios para sacar la licencia
Bot:    Hola! 🚗 Tenemos 3 paquetes:
        - Inicial 5 clases - ARS 95.000
        - Estandar 10 clases - ARS 175.000
        - Completo 20 clases - ARS 320.000
        Reservas con 30% por MercadoPago. ¿Cual te interesa?

Alumno: el estandar, vivo en Castelar
Bot:    Perfecto, pasamos a buscar por Castelar. Tengo Mar 13/05 16:00
        con Caro o Mie 14/05 09:00 con Marcelo. Link MP por ARS 52.500
        (30%): mpago.la/3Hk2Xy

Alumno: cuantas clases me quedan?
Bot:    Tomaste 4 de 10. Quedan 6 clases. Tu proxima es hoy 18hs con
        Caro en Castelar. ¿Confirmamos?

Alumno: cuando es el examen?
Bot:    El examen practico lo toma la Municipalidad en Av. Vergara 1530,
        Moron. Te recomiendo el paquete "Acompanamiento dia del examen"
        (ARS 45.000): el instructor te lleva y haces el practico con el
        auto del cole.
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

Configura `NEXT_PUBLIC_API_URL=http://localhost:3001` en apps/web antes de arrancar la web.

## Endpoints curl

```bash
# health
curl https://[API_URL]/

# probar el bot (sin Kapso)
curl -X POST https://[API_URL]/api/test \
  -H "Content-Type: application/json" \
  -d '{"phone":"+5491150000000","message":"cuanto sale el paquete de 10 clases"}'

# agendar primera clase
curl -X POST https://[API_URL]/api/test \
  -H "Content-Type: application/json" \
  -d '{"phone":"+5491150000000","message":"quiero agendar primera clase, vivo en Haedo"}'

# checkear avance
curl -X POST https://[API_URL]/api/test \
  -H "Content-Type: application/json" \
  -d '{"phone":"+5491133331111","message":"cuantas clases me quedan?"}'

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
3. Payload esperado: `{ from, text: { body }, image?: { url }, id }` (el codigo tolera variantes).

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
- Single tenant demo (Escuela Via Libre, Moron GBA Oeste) precargado con paquetes vendidos, clases, alumnos, examenes y conversaciones de muestra.
- State en memoria — se reinicia con cold starts.
- Vision de comprobantes: mock funcional (TODO V2 con vision real para validar DNI / comprobante MP / turno municipal).
- MercadoPago: links mock. TODO V2: integracion real con webhook de confirmacion.
- Para version vendible: Supabase + auth + multi-escuela + MercadoPago real + Google Calendar de cada instructor.

## Para vender este bot

- **ICP**: dueno-instructor de escuela de manejo con 1-8 instructores en AMBA, recibe 50-90 mensajes por dia en WhatsApp, hoy contesta entre clase y clase o tiene una recepcionista que cuesta ARS 900k/mes.
- **Pitch en 1 linea**: "Cobra senas, agenda clases y te avisa quien rinde el practico el jueves. Vos manejas, el bot administra."
- **ROI claro**: a ARS 59k/mes (Pro), si recupera 1 paquete Estandar al mes (ARS 175k) que se hubiera ido a la escuela de la otra cuadra por no contestar, se paga 3x.
- **Diferencial vs. competencia**: unico bot vertical-specific con base de paquetes precargada, tono rioplatense, MercadoPago embebido, vista de progreso del alumno y recordatorio automatico de examen practico municipal.
