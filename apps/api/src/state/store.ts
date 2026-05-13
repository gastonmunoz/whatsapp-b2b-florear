export interface Quote {
  id: string;
  clientPhone: string;
  paqueteId: string;
  paqueteNombre: string;
  vehiculo: string;
  precio: number;
  estado: 'pendiente' | 'reservada' | 'perdida' | 'pagada';
  createdAt: string;
}

export interface Lesson {
  id: string;
  clientPhone: string;
  clientName?: string;
  instructor: string;
  vehiculo: string;
  zonaRecoge: string;
  fecha: string;
  duracionMin: number;
  estado: 'confirmada' | 'cancelada' | 'completada' | 'no_show';
  createdAt: string;
}

export interface StudentProgress {
  id: string;
  phone: string;
  nombre: string;
  edad: number;
  paqueteNombre: string;
  vehiculo: string;
  clasesTotales: number;
  clasesTomadas: number;
  proximaFecha?: string;
  examenAgendado?: string;
}

export interface ExamSlot {
  id: string;
  clientPhone: string;
  clientName: string;
  fechaExamen: string;
  tipo: 'practico' | 'teorico';
  acompanamiento: boolean;
}

export interface ConversationMessage {
  role: 'user' | 'bot';
  text: string;
  intent?: string;
  ts: string;
}

export interface Conversation {
  phone: string;
  clientName?: string;
  messages: ConversationMessage[];
  lastIntent?: string;
  quotes: Quote[];
  lessons: Lesson[];
  status: 'active' | 'escalated' | 'closed';
  startedAt: string;
  updatedAt: string;
}

export interface BusinessMetrics {
  quotesToday: number;
  lessonsBooked: number;
  senasCobradas: number;
  topPackages: Map<string, number>;
  totalConversations: number;
  resolvedWithoutHuman: number;
  escalations: number;
  latencies: number[];
}

class Store {
  conversations: Map<string, Conversation> = new Map();
  quotes: Quote[] = [];
  lessons: Lesson[] = [];
  students: StudentProgress[] = [];
  examSlots: ExamSlot[] = [];
  processedMessageIds: Set<string> = new Set();
  metrics: BusinessMetrics = {
    quotesToday: 0,
    lessonsBooked: 0,
    senasCobradas: 0,
    topPackages: new Map(),
    totalConversations: 0,
    resolvedWithoutHuman: 0,
    escalations: 0,
    latencies: [],
  };
  startedAt = new Date().toISOString();

  constructor() {
    this.seedDemo();
  }

  private seedDemo() {
    const today = new Date();
    const iso = (d: Date) => d.toISOString();
    const addDays = (n: number, h = 0, m = 0) => { const d = new Date(today); d.setDate(d.getDate() + n); d.setHours(h, m, 0, 0); return d; };
    const tsAgo = (mins: number) => { const d = new Date(today); d.setMinutes(d.getMinutes() - mins); return iso(d); };

    const seedQuote = (q: Quote) => {
      this.quotes.push(q);
      this.metrics.topPackages.set(q.paqueteNombre, (this.metrics.topPackages.get(q.paqueteNombre) || 0) + 1);
      if (q.createdAt.slice(0, 10) === today.toISOString().slice(0, 10)) this.metrics.quotesToday++;
    };

    const seedLesson = (l: Lesson) => {
      this.lessons.push(l);
      if (l.estado === 'confirmada' || l.estado === 'completada') this.metrics.lessonsBooked++;
    };

    seedQuote({ id: 'q1', clientPhone: '+5491133331111', paqueteId: 'ramo-rosas-12', paqueteNombre: 'Ramo Clasico 12 Rosas Rojas', vehiculo: 'ramo', precio: 28000, estado: 'pagada', createdAt: tsAgo(2880) });
    seedQuote({ id: 'q2', clientPhone: '+5491144442222', paqueteId: 'bouquet-peonias', paqueteNombre: 'Bouquet Premium Peonias', vehiculo: 'ramo', precio: 48000, estado: 'reservada', createdAt: tsAgo(180) });
    seedQuote({ id: 'q3', clientPhone: '+5491155553333', paqueteId: 'arreglo-florero', paqueteNombre: 'Arreglo en Florero Vidrio', vehiculo: 'arreglo', precio: 38000, estado: 'pendiente', createdAt: tsAgo(95) });
    seedQuote({ id: 'q4', clientPhone: '+5491166664444', paqueteId: 'box-rosas-bombones', paqueteNombre: 'Caja Sorpresa Rosas + Bombones', vehiculo: 'box-regalo', precio: 35000, estado: 'pendiente', createdAt: tsAgo(40) });
    seedQuote({ id: 'q5', clientPhone: '+5491177775555', paqueteId: 'orquidea-phalaen', paqueteNombre: 'Orquidea Phalaenopsis', vehiculo: 'planta', precio: 32000, estado: 'reservada', createdAt: tsAgo(20) });
    seedQuote({ id: 'q6', clientPhone: '+5491188886666', paqueteId: 'corona-funebre', paqueteNombre: 'Corona Funebre Standard', vehiculo: 'corona', precio: 65000, estado: 'pagada', createdAt: tsAgo(1440) });
    seedQuote({ id: 'q7', clientPhone: '+5491133331111', paqueteId: 'ramo-estacion', paqueteNombre: 'Ramo Estacion Mix', vehiculo: 'ramo', precio: 22000, estado: 'pagada', createdAt: tsAgo(720) });
    this.metrics.senasCobradas = 28000 + 48000 * 0.5 + 35000 + 32000 * 0.5 + 65000 + 22000;

    seedLesson({ id: 'l1', clientPhone: '+5491133331111', clientName: 'Brenda Salas', instructor: 'Diego', vehiculo: 'Ramo Clasico 12 Rosas Rojas', zonaRecoge: 'Recoleta', fecha: addDays(0, 18, 0).toISOString(), duracionMin: 30, estado: 'confirmada', createdAt: tsAgo(300) });
    seedLesson({ id: 'l2', clientPhone: '+5491144442222', clientName: 'Tomas Vidal', instructor: 'Diego', vehiculo: 'Bouquet Premium Peonias', zonaRecoge: 'Palermo', fecha: addDays(1, 11, 0).toISOString(), duracionMin: 60, estado: 'confirmada', createdAt: tsAgo(170) });
    seedLesson({ id: 'l3', clientPhone: '+5491155553333', clientName: 'Yamila Ortiz', instructor: 'Maxi', vehiculo: 'Arreglo en Florero Vidrio', zonaRecoge: 'Vicente Lopez', fecha: addDays(1, 16, 0).toISOString(), duracionMin: 60, estado: 'confirmada', createdAt: tsAgo(90) });
    seedLesson({ id: 'l4', clientPhone: '+5491166664444', clientName: 'Felipe Ramos', instructor: 'Diego', vehiculo: 'Caja Sorpresa Rosas + Bombones', zonaRecoge: 'Belgrano', fecha: addDays(2, 12, 0).toISOString(), duracionMin: 60, estado: 'confirmada', createdAt: tsAgo(30) });
    seedLesson({ id: 'l5', clientPhone: '+5491177775555', clientName: 'Lucia Marquez', instructor: 'Maxi', vehiculo: 'Orquidea Phalaenopsis', zonaRecoge: 'Olivos', fecha: addDays(3, 17, 0).toISOString(), duracionMin: 60, estado: 'confirmada', createdAt: tsAgo(15) });
    seedLesson({ id: 'l6', clientPhone: '+5491188886666', clientName: 'Diego Funes', instructor: 'Diego', vehiculo: 'Corona Funebre Standard', zonaRecoge: 'Palermo (sala velatoria)', fecha: addDays(-1, 14, 0).toISOString(), duracionMin: 90, estado: 'completada', createdAt: tsAgo(1440) });

    this.students.push(
      { id: 's1', phone: '+5491133331111', nombre: 'Brenda Salas', edad: 7, paqueteNombre: 'VIP · 7 pedidos · 3 fechas guardadas', vehiculo: 'cliente-vip', clasesTotales: 3, clasesTomadas: 7, proximaFecha: addDays(0, 18, 0).toISOString(), examenAgendado: addDays(8, 0, 0).toISOString() },
      { id: 's2', phone: '+5491144442222', nombre: 'Tomas Vidal', edad: 2, paqueteNombre: 'Regular · 2 pedidos · 1 fecha guardada', vehiculo: 'cliente', clasesTotales: 1, clasesTomadas: 2, proximaFecha: addDays(1, 11, 0).toISOString() },
      { id: 's3', phone: '+5491155553333', nombre: 'Yamila Ortiz', edad: 1, paqueteNombre: 'Nueva · 1er pedido', vehiculo: 'cliente', clasesTotales: 0, clasesTomadas: 1, proximaFecha: addDays(1, 16, 0).toISOString() },
      { id: 's4', phone: '+5491177775555', nombre: 'Lucia Marquez', edad: 12, paqueteNombre: 'VIP · 12 pedidos · 4 fechas guardadas', vehiculo: 'cliente-vip', clasesTotales: 4, clasesTomadas: 12, proximaFecha: addDays(3, 17, 0).toISOString(), examenAgendado: addDays(14, 0, 0).toISOString() },
      { id: 's5', phone: '+5491166664444', nombre: 'Felipe Ramos', edad: 4, paqueteNombre: 'Regular · 4 pedidos · 2 fechas guardadas', vehiculo: 'cliente', clasesTotales: 2, clasesTomadas: 4, proximaFecha: addDays(2, 12, 0).toISOString(), examenAgendado: addDays(20, 0, 0).toISOString() },
    );

    this.examSlots.push(
      { id: 'e1', clientPhone: '+5491133331111', clientName: 'Brenda Salas → Cumple Mama', fechaExamen: addDays(8, 0, 0).toISOString(), tipo: 'practico', acompanamiento: true },
      { id: 'e2', clientPhone: '+5491177775555', clientName: 'Lucia Marquez → Aniversario', fechaExamen: addDays(14, 0, 0).toISOString(), tipo: 'practico', acompanamiento: true },
      { id: 'e3', clientPhone: '+5491166664444', clientName: 'Felipe Ramos → Cumple Hija', fechaExamen: addDays(20, 0, 0).toISOString(), tipo: 'teorico', acompanamiento: false },
      { id: 'e4', clientPhone: '+5491155557777', clientName: 'Mariana Echeverria → Cumple Pareja', fechaExamen: addDays(2, 0, 0).toISOString(), tipo: 'practico', acompanamiento: true },
      { id: 'e5', clientPhone: '+5491122223333', clientName: 'Pablo Yannelli → Dia de la Madre', fechaExamen: addDays(5, 0, 0).toISOString(), tipo: 'teorico', acompanamiento: false },
    );

    const convo = (phone: string, clientName: string, msgs: ConversationMessage[], status: Conversation['status'] = 'closed', intent = 'shop_info') => {
      this.conversations.set(phone, {
        phone, clientName, messages: msgs, lastIntent: intent, quotes: [], lessons: [],
        status, startedAt: msgs[0]?.ts || iso(today), updatedAt: msgs[msgs.length - 1]?.ts || iso(today),
      });
      this.metrics.totalConversations++;
      if (status !== 'escalated') this.metrics.resolvedWithoutHuman++;
      else this.metrics.escalations++;
    };

    convo('+5491144442222', 'Tomas Vidal', [
      { role: 'user', text: 'hola, queria mandarle peonias a mi novia manana, vive en palermo', ts: tsAgo(180), intent: 'place_order' },
      { role: 'bot', text: 'Que lindo gesto 🌷 Tenemos Bouquet Premium Peonias en ARS 48.000 (8 peonias importadas). Manana Diego entrega en Palermo entre 11 y 12. ¿A nombre de quien y direccion?', ts: tsAgo(179) },
      { role: 'user', text: 'a nombre de Sofia, Honduras 4823 8B. quiero ponerle una tarjeta', ts: tsAgo(175), intent: 'place_order' },
      { role: 'bot', text: 'Anotado. ¿Que mensaje queres en la tarjeta? Te paso link de sena (50%) ARS 24.000 por MercadoPago y reservamos el horario.', ts: tsAgo(174) },
      { role: 'user', text: '"Para mi flor preferida. Te amo, T". Dale, mandame el link', ts: tsAgo(172), intent: 'place_order' },
      { role: 'bot', text: 'Listo! Link: mpago.la/3Hk2Xy. Apenas veo el comprobante confirmo entrega manana 11-12hs ✨', ts: tsAgo(171) },
    ], 'closed', 'place_order');

    convo('+5491133331111', 'Brenda Salas', [
      { role: 'user', text: 'hola carla, ya salio el ramo para mi vieja?', ts: tsAgo(150), intent: 'check_order' },
      { role: 'bot', text: 'Hola Bren! 📦 Tu Ramo Clasico 12 Rosas Rojas sale en 15 min con Diego para Recoleta. Estimado entrega 18:30. Te aviso cuando llegue ✨', ts: tsAgo(149) },
    ], 'closed', 'check_order');

    convo('+5491155553333', 'Yamila Ortiz', [
      { role: 'user', text: 'cuanto sale un arreglo lindo para regalo de cumple?', ts: tsAgo(95), intent: 'product_quote' },
      { role: 'bot', text: '💐 Te recomiendo Arreglo Florero Vidrio ARS 38.000 (queda el florero de regalo) o Caja Sorpresa Rosas + Bombones ARS 35.000. ¿Cual te tira?', ts: tsAgo(94) },
    ], 'active', 'product_quote');

    convo('+5491188886666', 'Diego Funes', [
      { role: 'user', text: 'necesito una corona funebre, mi tio fallecio. Velatorio en sala de Palermo', ts: tsAgo(40), intent: 'place_order' },
      { role: 'bot', text: 'Te acompaño Diego. Corona Funebre Standard ARS 65.000, entrega en sala en 2-3hs. ¿Nombre del tio para la cinta y direccion exacta del velatorio?', ts: tsAgo(39) },
      { role: 'user', text: 'Hugo Funes. Es en Servicios Especiales Pinares, Av Las Heras 2200', ts: tsAgo(38), intent: 'place_order' },
      { role: 'bot', text: 'Anotado. Cinta dira "Tio Hugo - Con todo el carino, Diego". Te paso link MP por el total. Apenas pagas sale Maxi para el velatorio.', ts: tsAgo(37) },
    ], 'closed', 'place_order');

    convo('+5491199997777', 'Cliente queja', [
      { role: 'user', text: 'llegaron las rosas marchitas y aplastadas, estoy muy enojada', ts: tsAgo(20), intent: 'human_handoff' },
      { role: 'bot', text: 'Lamento mucho eso. Le aviso ahora mismo a Carla, te contacta en minutos por aca. Si podes mandame una foto asi llega con contexto y resolvemos hoy.', ts: tsAgo(19) },
    ], 'escalated', 'human_handoff');

    this.metrics.latencies.push(720, 880, 940, 810, 1120, 690, 950, 1050);
  }
}

export const store = new Store();
