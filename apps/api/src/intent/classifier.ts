export type Intent =
  | 'quote_request'
  | 'book_lesson'
  | 'reschedule'
  | 'cancel'
  | 'check_progress'
  | 'exam_info'
  | 'payment_info'
  | 'school_info'
  | 'human_handoff';

const PROGRESS_KEYWORDS = [
  'cuantas clases me quedan', 'cuantas me faltan', 'cuanto progreso', 'como vengo',
  'cuantas tome', 'cuantas di', 'me quedan clases', 'avance', 'como voy', 'mi paquete',
];

const EXAM_KEYWORDS = [
  'examen', 'turno examen', 'rendir', 'rinde', 'centro de emision', 'licencia', 'sacar la licencia',
  'examen practico', 'examen teorico', 'cenat', 'vergara', 'municipalidad licencia',
];

const HANDOFF_KEYWORDS = [
  'hablar con un humano', 'hablar con alguien', 'hablar con la dueña', 'hablar con la directora',
  'queja', 'reclamo', 'no me convence', 'asesoramiento personal', 'caso especial', 'es complicado',
];

const PAYMENT_KEYWORDS = [
  'como pago', 'medios de pago', 'transferencia', 'cbu', 'alias', 'mercadopago', 'tarjeta',
  'cuotas', 'efectivo', 'comprobante de pago', 'pasarme el alias', 'datos para depositar',
];

export function classifyIntentHeuristic(text: string): Intent {
  const t = text.toLowerCase();

  if (HANDOFF_KEYWORDS.some(k => t.includes(k))) return 'human_handoff';
  if (PROGRESS_KEYWORDS.some(k => t.includes(k))) return 'check_progress';
  if (EXAM_KEYWORDS.some(k => t.includes(k))) return 'exam_info';
  if (PAYMENT_KEYWORDS.some(k => t.includes(k))) return 'payment_info';

  if (/(precio|cuanto sale|cuanto cuesta|cuanto cobran|paquete|paquetes|tarifa|valores|cuanto saldria|cuanto vale|costo)/.test(t)) return 'quote_request';
  if (/(cancelar|cancelo|no voy a poder|baja la clase|cancela mi clase|no puedo ir)/.test(t)) return 'cancel';
  if (/(cambiar|cambio|mover|postergar|reprogramar|otro dia|otra fecha|me surgio)/.test(t) && /(clase|turno|hora)/.test(t)) return 'reschedule';
  if (/(reservar|sacar turno|turno|agendar|me anoto|anotame|inscribirme|empezar|primera clase|arrancar|disponibilidad|cuando pueden|cuando tienen|cuando hay lugar|clase|practica)/.test(t)) return 'book_lesson';
  if (/(horario|direccion|donde estan|donde queda|como llego|zona|cubren|pasan a buscar|info|informacion|abren)/.test(t)) return 'school_info';

  return 'school_info';
}
