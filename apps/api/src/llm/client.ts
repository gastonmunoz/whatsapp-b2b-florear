import Anthropic from '@anthropic-ai/sdk';
import { systemPrompt } from './prompts';
import { Intent } from '../intent/classifier';

const apiKey = process.env.ANTHROPIC_API_KEY;
const client = apiKey ? new Anthropic({ apiKey }) : null;

export interface LlmContext {
  intent: Intent;
  conversationHistory: { role: 'user' | 'assistant'; content: string }[];
  userMessage: string;
}

export interface VisionResult {
  documentGuess: 'comprobante_pago' | 'foto_referencia' | 'otro';
  notes: string;
}

// TODO V2: vision real para comprobante MP o foto de referencia de cliente
export async function analyzeReference(_imageUrl: string): Promise<VisionResult> {
  return {
    documentGuess: 'comprobante_pago',
    notes: 'comprobante MP detectado, monto coincide con sena del pedido',
  };
}

export async function generateBotReply(ctx: LlmContext): Promise<string> {
  if (!client) {
    return mockReply(ctx);
  }
  try {
    const resp = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 350,
      system: systemPrompt(),
      messages: [
        ...ctx.conversationHistory.slice(-6).map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: `[intent=${ctx.intent}] ${ctx.userMessage}` },
      ],
    });
    const block = resp.content[0];
    if (block.type === 'text') return block.text;
    return mockReply(ctx);
  } catch (e) {
    console.error('llm_error', e);
    return mockReply(ctx);
  }
}

function mockReply(ctx: LlmContext): string {
  switch (ctx.intent) {
    case 'product_quote':
      return 'Hola! Te paso lo mas pedido 💐\n• Ramo Clasico 12 Rosas — ARS 28.000\n• Ramo Estacion Mix — ARS 22.000\n• Bouquet Peonias — ARS 48.000\n• Arreglo Florero Vidrio — ARS 38.000\n• Caja Rosas + Bombones — ARS 35.000\nReservas con 50% por MercadoPago. ¿Cual te tira?';
    case 'place_order':
      return 'Dale! Para tomarte el pedido necesito: producto, para quien, direccion de entrega, fecha/horario y mensaje para la tarjeta si lleva regalo. Si confirmas antes de 14hs entregamos hoy mismo 🌹';
    case 'reschedule':
      return 'Sin drama, movemos la entrega. Decime nueva fecha y horario. Si cambias con menos de 4hs no podemos garantizar la frescura del ramo original.';
    case 'cancel':
      return 'Listo, cancelo el pedido. Si avisas con menos de 4hs perdes la sena (politica del local). Si queres reprogramar mantenemos el credito.';
    case 'check_order':
      return 'Te chequeo el pedido 📦 Ramo Clasico 12 Rosas: sale en 15 min con Diego para Recoleta. Estimado 18:30. Te aviso cuando llegue.';
    case 'upcoming_dates':
      return 'Estas son tus fechas guardadas 🌷\n• Cumple mama: 22/05 (en 9 dias) → sugerencia: Arreglo Florero Vidrio\n• Aniversario novia: 10/06 (en 28 dias) → sugerencia: Bouquet Peonias\n¿Te preparo el primero?';
    case 'payment_info':
      return 'Aceptamos transferencia, MercadoPago, efectivo contra entrega y tarjeta (3 cuotas sin interes). Te paso link MP por la sena (50%) y confirmamos entrega apenas veamos comprobante ✨';
    case 'shop_info':
      return 'Floreria La Camelia 🌹 Honduras 5402, Palermo Soho. Lun-Sab 9-20hs, Dom 10-14hs. Enviamos a Palermo, Recoleta, Belgrano, Villa Crespo, Caballito, Nunez, Colegiales, Vte Lopez, Olivos, La Lucila. ¿Catalogo o tomamos pedido?';
    case 'human_handoff':
      return 'Te paso con Carla (la duena) ahora. Te contesta por aca en minutos. Mientras tanto si podes contame que paso asi llega con contexto.';
    default:
      return 'Hola! Soy el asistente de Floreria La Camelia, Palermo. Puedo pasarte catalogo, tomarte pedido, decirte donde esta tu envio o guardarte una fecha importante. ¿En que te ayudo?';
  }
}
