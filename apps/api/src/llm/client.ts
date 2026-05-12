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
  documentGuess: 'dni' | 'comprobante_pago' | 'turno_municipalidad' | 'otro';
  notes: string;
}

// TODO V2: real vision call (DNI para inscripcion, comprobante pago, turno municipal escaneado)
export async function analyzeReference(_imageUrl: string): Promise<VisionResult> {
  return {
    documentGuess: 'comprobante_pago',
    notes: 'comprobante MP detectado, monto estimado coincide con paquete estandar',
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
    case 'quote_request':
      return 'Hola! Te paso los paquetes 🚗\n• Inicial 5 clases — ARS 95.000\n• Estandar 10 clases — ARS 175.000\n• Completo 20 clases — ARS 320.000\nMoto desde ARS 78.000. Reservas con 30% por MercadoPago y arrancamos cuando quieras. ¿Cual te interesa?';
    case 'book_lesson':
      return 'Dale! Para anotarte necesito: nombre, edad (17+), si queres auto manual / automatico o moto, y la zona donde pasamos a buscarte. Esta semana tengo: Mar 13/05 16:00, Mie 14/05 09:00, Jue 15/05 18:00. ✅';
    case 'reschedule':
      return 'Sin drama, te muevo la clase. ¿Que dia tenes ahora y para cuando la queres? El credito se transfiere si avisas con mas de 12hs.';
    case 'cancel':
      return 'Listo, cancelo la clase. Si avisas con menos de 12hs el credito se pierde (politica del cole). Si queres reprogramar te busco otro horario.';
    case 'check_progress':
      return 'Te paso tu avance 📅\nPaquete: Estandar 10 clases (auto manual)\nTomadas: 4 / 10\nQuedan: 6 clases\nUltima clase: lunes 11/05 con Caro. ¿Cuando queres la proxima?';
    case 'exam_info':
      return 'El examen practico lo toma la Municipalidad en Av. Vergara 1530, Moron. Te recomiendo el paquete "Acompanamiento dia del examen" (ARS 45.000): el instructor te lleva al centro y haces el practico con el auto del cole. ¿Te lo agendo?';
    case 'payment_info':
      return 'Aceptamos transferencia, MercadoPago, efectivo o tarjeta (debito/credito en 3 cuotas sin interes). Te paso el link de MP cuando elijas paquete y te confirmo el horario apenas veamos el comprobante ✅';
    case 'school_info':
      return 'Escuela Via Libre 🚗 Av. Rivadavia 16320, Moron. Lun-Sab 7 a 21hs. Pasamos a buscar por Moron, Castelar, Haedo, Ramos, Ituzaingo, El Palomar y Villa Sarmiento. ¿Te paso paquetes o agendamos primera clase?';
    case 'human_handoff':
      return 'Dale, le aviso a la directora. Te contesta en el dia por aca. Mientras tanto si podes contame brevemente que necesitas asi llega con contexto.';
    default:
      return 'Hola! Soy el asistente de Escuela Via Libre, Moron. Puedo pasarte paquetes, agendar tu primera clase, contarte sobre el examen practico o decirte cuantas clases te quedan. ¿En que te ayudo?';
  }
}
