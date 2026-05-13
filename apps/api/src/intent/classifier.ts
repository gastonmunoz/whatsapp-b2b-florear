export type Intent =
  | 'product_quote'
  | 'place_order'
  | 'reschedule'
  | 'cancel'
  | 'check_order'
  | 'upcoming_dates'
  | 'payment_info'
  | 'shop_info'
  | 'human_handoff';

const ORDER_STATUS_KEYWORDS = [
  'mi pedido', 'donde esta el pedido', 'ya salio', 'ya lo entregaron', 'donde va', 'cuando llega',
  'estado del pedido', 'numero de seguimiento', 'mi ramo', 'mi arreglo', 'le llego',
];

const RECURRING_DATE_KEYWORDS = [
  'fechas que tengo', 'fechas guardadas', 'tengo guardadas', 'fechas tengo', 'avisame', 'recordame', 'cumple de mi', 'aniversario',
  'dia de la madre', 'dia de la mujer', 'san valentin', 'mes que viene', 'todos los anos',
  'guardame', 'guardar fecha', 'guardar cumple',
];

const HANDOFF_KEYWORDS = [
  'hablar con un humano', 'hablar con alguien', 'hablar con la duena', 'hablar con carla',
  'queja', 'reclamo', 'no llego el pedido', 'flores rotas', 'flores marchitas', 'caso urgente',
  'me cobraron mal',
];

const PAYMENT_KEYWORDS = [
  'como pago', 'medios de pago', 'transferencia', 'cbu', 'alias', 'mercadopago', 'tarjeta',
  'cuotas', 'efectivo', 'comprobante', 'pasame el alias', 'datos para depositar', 'link de pago',
];

export function classifyIntentHeuristic(text: string): Intent {
  const t = text.toLowerCase();

  if (HANDOFF_KEYWORDS.some(k => t.includes(k))) return 'human_handoff';
  if (RECURRING_DATE_KEYWORDS.some(k => t.includes(k))) return 'upcoming_dates';
  if (ORDER_STATUS_KEYWORDS.some(k => t.includes(k))) return 'check_order';
  if (PAYMENT_KEYWORDS.some(k => t.includes(k))) return 'payment_info';

  if (/(precio|cuanto sale|cuanto cuesta|cuanto cobran|tarifa|valores|cuanto vale|costo|catalogo)/.test(t)) return 'product_quote';
  if (/(cancelar|cancelo|no voy a poder|baja el pedido|cancela mi pedido)/.test(t)) return 'cancel';
  if (/(cambiar|cambio|mover|postergar|reprogramar|otro dia|otra fecha|otra hora|me surgio)/.test(t) && /(pedido|entrega|ramo|arreglo)/.test(t)) return 'reschedule';
  if (/(quiero pedir|hacer pedido|encargar|encargo|mandar|enviar|para mi novia|para mi mama|para mi mujer|para regalar|le quiero mandar|comprar ramo|comprar flores|llevame|reservar)/.test(t)) return 'place_order';
  if (/(horario|direccion|donde estan|donde queda|como llego|zona|cubren|envian|llevan|info|informacion|abren|hacen envios)/.test(t)) return 'shop_info';

  return 'shop_info';
}
