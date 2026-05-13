import { classifyIntentHeuristic, Intent } from '../intent/classifier';
import { generateBotReply, analyzeReference } from '../llm/client';
import { DEMO_TENANT } from '../tenant/demo-tenant';
import { store, Quote } from '../state/store';

export interface ProcessInput {
  phone: string;
  message: string;
  clientName?: string;
  imageUrl?: string;
}

export interface ProcessResult {
  botResponse: string;
  intent: Intent;
  escalated: boolean;
  latencyMs: number;
  quote?: Quote;
}

export async function processMessage(input: ProcessInput): Promise<ProcessResult> {
  const { phone, message, clientName, imageUrl } = input;
  const start = Date.now();

  let convo = store.conversations.get(phone);
  if (!convo) {
    convo = {
      phone,
      clientName,
      messages: [],
      quotes: [],
      lessons: [],
      status: 'active',
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store.conversations.set(phone, convo);
    store.metrics.totalConversations++;
  }
  if (clientName && !convo.clientName) convo.clientName = clientName;

  let botResponse: string;
  let intent: Intent;
  let generatedQuote: Quote | undefined;

  if (imageUrl) {
    intent = 'payment_info';
    convo.messages.push({ role: 'user', text: `[imagen adjunta] ${message}`, intent, ts: new Date().toISOString() });
    convo.lastIntent = intent;
    const vision = await analyzeReference(imageUrl);
    botResponse = `Vi tu ${vision.documentGuess === 'comprobante_pago' ? 'comprobante' : 'imagen'} ✨ ${vision.notes}. En breve te confirmamos la entrega.`;
  } else {
    intent = classifyIntentHeuristic(message);
    convo.messages.push({ role: 'user', text: message, intent, ts: new Date().toISOString() });
    convo.lastIntent = intent;

    if (intent === 'product_quote' || intent === 'place_order') {
      const t = message.toLowerCase();
      let producto = DEMO_TENANT.productos.find(p => p.id === 'ramo-rosas-12');
      if (t.includes('peonia')) producto = DEMO_TENANT.productos.find(p => p.id === 'bouquet-peonias');
      else if (t.includes('orquidea')) producto = DEMO_TENANT.productos.find(p => p.id === 'orquidea-phalaen');
      else if (t.includes('suculenta') || t.includes('planta')) producto = DEMO_TENANT.productos.find(p => p.id === 'planta-suculenta');
      else if (t.includes('arreglo') || t.includes('florero')) producto = DEMO_TENANT.productos.find(p => p.id === 'arreglo-florero');
      else if (t.includes('caja') || t.includes('bombon') || t.includes('sorpresa')) producto = DEMO_TENANT.productos.find(p => p.id === 'box-rosas-bombones');
      else if (t.includes('corona') || t.includes('funebre') || t.includes('velatorio')) producto = DEMO_TENANT.productos.find(p => p.id === 'corona-funebre');
      else if (t.includes('estacion') || t.includes('mix') || t.includes('variad')) producto = DEMO_TENANT.productos.find(p => p.id === 'ramo-estacion');

      if (producto) {
        generatedQuote = {
          id: `q-${Date.now()}`,
          clientPhone: phone,
          paqueteId: producto.id,
          paqueteNombre: producto.nombre,
          vehiculo: producto.tipo,
          precio: producto.precio,
          estado: 'pendiente',
          createdAt: new Date().toISOString(),
        };
        store.quotes.push(generatedQuote);
        convo.quotes.push(generatedQuote);
        store.metrics.quotesToday++;
        store.metrics.topPackages.set(producto.nombre, (store.metrics.topPackages.get(producto.nombre) || 0) + 1);
      }
    }

    const history = convo.messages.slice(-6).map(m => ({
      role: (m.role === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
      content: m.text,
    }));

    botResponse = await generateBotReply({ intent, conversationHistory: history, userMessage: message });
  }

  convo.messages.push({ role: 'bot', text: botResponse, ts: new Date().toISOString() });
  convo.updatedAt = new Date().toISOString();

  const escalated = intent === 'human_handoff';
  if (escalated) {
    convo.status = 'escalated';
    store.metrics.escalations++;
  } else {
    store.metrics.resolvedWithoutHuman++;
  }

  const latencyMs = Date.now() - start;
  store.metrics.latencies.push(latencyMs);
  if (store.metrics.latencies.length > 100) store.metrics.latencies.shift();

  return { botResponse, intent, escalated, latencyMs, quote: generatedQuote };
}
