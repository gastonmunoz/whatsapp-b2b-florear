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

    seedQuote({ id: 'q1', clientPhone: '+5491133331111', paqueteId: 'p-auto-10', paqueteNombre: 'Paquete Estandar Auto', vehiculo: 'auto-manual', precio: 175000, estado: 'pagada', createdAt: tsAgo(2880) });
    seedQuote({ id: 'q2', clientPhone: '+5491144442222', paqueteId: 'p-auto-5', paqueteNombre: 'Paquete Inicial Auto', vehiculo: 'auto-manual', precio: 95000, estado: 'reservada', createdAt: tsAgo(180) });
    seedQuote({ id: 'q3', clientPhone: '+5491155553333', paqueteId: 'p-moto-10', paqueteNombre: 'Paquete Moto 10', vehiculo: 'moto', precio: 145000, estado: 'pendiente', createdAt: tsAgo(95) });
    seedQuote({ id: 'q4', clientPhone: '+5491166664444', paqueteId: 'p-auto-aut-10', paqueteNombre: 'Paquete Auto Automatico 10', vehiculo: 'auto-automatico', precio: 195000, estado: 'pendiente', createdAt: tsAgo(40) });
    seedQuote({ id: 'q5', clientPhone: '+5491177775555', paqueteId: 'p-auto-20', paqueteNombre: 'Paquete Completo Auto', vehiculo: 'auto-manual', precio: 320000, estado: 'reservada', createdAt: tsAgo(20) });
    seedQuote({ id: 'q6', clientPhone: '+5491188886666', paqueteId: 'p-acomp', paqueteNombre: 'Acompanamiento dia del examen practico', vehiculo: 'auto-manual', precio: 45000, estado: 'pagada', createdAt: tsAgo(1440) });
    this.metrics.senasCobradas = 175000 + 95000 * 0.3 + 320000 * 0.3 + 45000;

    seedLesson({ id: 'l1', clientPhone: '+5491133331111', clientName: 'Brenda Salas', instructor: 'Caro', vehiculo: 'auto-manual', zonaRecoge: 'Castelar', fecha: addDays(0, 18, 0).toISOString(), duracionMin: 60, estado: 'confirmada', createdAt: tsAgo(300) });
    seedLesson({ id: 'l2', clientPhone: '+5491144442222', clientName: 'Tomas Vidal', instructor: 'Marcelo', vehiculo: 'auto-manual', zonaRecoge: 'Haedo', fecha: addDays(1, 9, 0).toISOString(), duracionMin: 60, estado: 'confirmada', createdAt: tsAgo(170) });
    seedLesson({ id: 'l3', clientPhone: '+5491155553333', clientName: 'Yamila Ortiz', instructor: 'Pablo', vehiculo: 'moto', zonaRecoge: 'Moron', fecha: addDays(1, 16, 0).toISOString(), duracionMin: 45, estado: 'confirmada', createdAt: tsAgo(90) });
    seedLesson({ id: 'l4', clientPhone: '+5491166664444', clientName: 'Felipe Ramos', instructor: 'Sofi', vehiculo: 'auto-automatico', zonaRecoge: 'Ituzaingo', fecha: addDays(2, 11, 0).toISOString(), duracionMin: 60, estado: 'confirmada', createdAt: tsAgo(30) });
    seedLesson({ id: 'l5', clientPhone: '+5491177775555', clientName: 'Lucia Marquez', instructor: 'Caro', vehiculo: 'auto-manual', zonaRecoge: 'Moron', fecha: addDays(3, 19, 0).toISOString(), duracionMin: 60, estado: 'confirmada', createdAt: tsAgo(15) });
    seedLesson({ id: 'l6', clientPhone: '+5491133331111', clientName: 'Brenda Salas', instructor: 'Caro', vehiculo: 'auto-manual', zonaRecoge: 'Castelar', fecha: addDays(-1, 17, 0).toISOString(), duracionMin: 60, estado: 'completada', createdAt: tsAgo(2880) });

    this.students.push(
      { id: 's1', phone: '+5491133331111', nombre: 'Brenda Salas', edad: 19, paqueteNombre: 'Paquete Estandar Auto', vehiculo: 'auto-manual', clasesTotales: 10, clasesTomadas: 4, proximaFecha: addDays(0, 18, 0).toISOString(), examenAgendado: addDays(20, 9, 0).toISOString() },
      { id: 's2', phone: '+5491144442222', nombre: 'Tomas Vidal', edad: 18, paqueteNombre: 'Paquete Inicial Auto', vehiculo: 'auto-manual', clasesTotales: 5, clasesTomadas: 1, proximaFecha: addDays(1, 9, 0).toISOString() },
      { id: 's3', phone: '+5491155553333', nombre: 'Yamila Ortiz', edad: 22, paqueteNombre: 'Paquete Moto 10', vehiculo: 'moto', clasesTotales: 10, clasesTomadas: 0, proximaFecha: addDays(1, 16, 0).toISOString() },
      { id: 's4', phone: '+5491177775555', nombre: 'Lucia Marquez', edad: 25, paqueteNombre: 'Paquete Completo Auto', vehiculo: 'auto-manual', clasesTotales: 20, clasesTomadas: 12, proximaFecha: addDays(3, 19, 0).toISOString(), examenAgendado: addDays(10, 14, 0).toISOString() },
      { id: 's5', phone: '+5491188886666', nombre: 'Diego Funes', edad: 30, paqueteNombre: 'Acompanamiento examen', vehiculo: 'auto-manual', clasesTotales: 1, clasesTomadas: 0, examenAgendado: addDays(2, 11, 30).toISOString() },
    );

    this.examSlots.push(
      { id: 'e1', clientPhone: '+5491133331111', clientName: 'Brenda Salas', fechaExamen: addDays(20, 9, 0).toISOString(), tipo: 'practico', acompanamiento: true },
      { id: 'e2', clientPhone: '+5491177775555', clientName: 'Lucia Marquez', fechaExamen: addDays(10, 14, 0).toISOString(), tipo: 'practico', acompanamiento: true },
      { id: 'e3', clientPhone: '+5491188886666', clientName: 'Diego Funes', fechaExamen: addDays(2, 11, 30).toISOString(), tipo: 'practico', acompanamiento: true },
    );

    const convo = (phone: string, clientName: string, msgs: ConversationMessage[], status: Conversation['status'] = 'closed', intent = 'school_info') => {
      this.conversations.set(phone, {
        phone, clientName, messages: msgs, lastIntent: intent, quotes: [], lessons: [],
        status, startedAt: msgs[0]?.ts || iso(today), updatedAt: msgs[msgs.length - 1]?.ts || iso(today),
      });
      this.metrics.totalConversations++;
      if (status !== 'escalated') this.metrics.resolvedWithoutHuman++;
      else this.metrics.escalations++;
    };

    convo('+5491144442222', 'Tomas Vidal', [
      { role: 'user', text: 'hola, quería saber los precios de los paquetes', ts: tsAgo(180), intent: 'quote_request' },
      { role: 'bot', text: 'Hola Tomas! 🚗 Inicial 5 clases ARS 95.000 / Estandar 10 ARS 175.000 / Completo 20 ARS 320.000. Moto desde 78k. Con 30% reservas y arrancamos. ¿Cual?', ts: tsAgo(179) },
      { role: 'user', text: 'me gusta el inicial, tengo 18, vivo en haedo', ts: tsAgo(175), intent: 'book_lesson' },
      { role: 'bot', text: 'Perfecto. Pasamos a buscarte por Haedo. Tengo Mie 14/05 09:00 con Marcelo. Para reservar mando link MP por ARS 28.500 (30%). ¿Va?', ts: tsAgo(174) },
      { role: 'user', text: 'dale', ts: tsAgo(172), intent: 'book_lesson' },
      { role: 'bot', text: 'Listo! Link: mpago.la/3Hk2Xy. Apenas veo el comprobante te confirmo la clase ✅', ts: tsAgo(171) },
    ], 'closed', 'book_lesson');

    convo('+5491133331111', 'Brenda Salas', [
      { role: 'user', text: 'hola caro, cuantas clases me quedan?', ts: tsAgo(150), intent: 'check_progress' },
      { role: 'bot', text: 'Hola Bren! 📅 Tomaste 4 de 10. Te quedan 6 clases. Tu proxima es hoy 18hs con Caro en Castelar. ¿Confirmamos?', ts: tsAgo(149) },
    ], 'closed', 'check_progress');

    convo('+5491155553333', 'Yamila Ortiz', [
      { role: 'user', text: 'cuanto sale el paquete de moto?', ts: tsAgo(95), intent: 'quote_request' },
      { role: 'bot', text: 'Moto 5 clases ARS 78.000 / Moto 10 clases ARS 145.000 🏍 Clases de 45 min con Pablo. ¿Cual queres?', ts: tsAgo(94) },
    ], 'active', 'quote_request');

    convo('+5491188886666', 'Diego Funes', [
      { role: 'user', text: 'tengo turno examen el jueves, me hacen el acompañamiento?', ts: tsAgo(40), intent: 'exam_info' },
      { role: 'bot', text: 'Si! Acompanamiento ARS 45.000: te paso a buscar, vamos juntos a Vergara 1530 y hacés el practico con el auto del cole. ¿Te lo confirmo para el jueves?', ts: tsAgo(39) },
      { role: 'user', text: 'dale', ts: tsAgo(38), intent: 'book_lesson' },
      { role: 'bot', text: 'Listo Diego, agendado. Te paso el link de pago: mpago.la/9PqR4n. ¡Mucha suerte el jueves! 🚗✅', ts: tsAgo(37) },
    ], 'closed', 'book_lesson');

    convo('+5491199997777', 'Cliente queja', [
      { role: 'user', text: 'estoy muy descontento con el instructor, quiero hablar con la directora', ts: tsAgo(20), intent: 'human_handoff' },
      { role: 'bot', text: 'Lamento eso Vero. Le aviso ahora a Caro (directora), te contacta en el dia por aca. Si podes contame brevemente que paso asi llega con contexto.', ts: tsAgo(19) },
    ], 'escalated', 'human_handoff');

    this.metrics.latencies.push(720, 880, 940, 810, 1120, 690, 950, 1050);
  }
}

export const store = new Store();
