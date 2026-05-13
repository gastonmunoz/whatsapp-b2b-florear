import request from 'supertest';
import { createApp } from '../src/app';

jest.mock('../src/llm/client', () => ({
  generateBotReply: jest.fn().mockResolvedValue('respuesta mock del bot'),
  analyzeReference: jest.fn().mockResolvedValue({ documentGuess: 'comprobante_pago', notes: 'mock' }),
}));

describe('FloreAR API', () => {
  const app = createApp();

  it('GET / returns ok health with FloreAR data', async () => {
    const r = await request(app).get('/');
    expect(r.status).toBe(200);
    expect(r.body.ok).toBe(true);
    expect(r.body.product).toBe('FloreAR');
    expect(r.body.demo_business).toContain('Camelia');
  });

  it('POST /api/test returns bot response for product_quote', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150000000', message: 'cuanto sale un ramo de peonias',
    });
    expect(r.status).toBe(200);
    expect(r.body.bot_response).toBeTruthy();
    expect(r.body.intent_detected).toBe('product_quote');
    expect(r.body.quote).not.toBeNull();
  });

  it('POST /api/test detects place_order intent', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150001111', message: 'quiero mandarle un ramo a mi novia manana',
    });
    expect(r.status).toBe(200);
    expect(r.body.intent_detected).toBe('place_order');
  });

  it('POST /api/test detects upcoming_dates intent', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150002222', message: 'que fechas tengo guardadas?',
    });
    expect(r.body.intent_detected).toBe('upcoming_dates');
  });

  it('POST /api/test detects check_order intent', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150003333', message: 'ya salio mi pedido?',
    });
    expect(r.body.intent_detected).toBe('check_order');
  });

  it('POST /api/test detects human_handoff and escalates', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150009999', message: 'tengo una queja, las flores llegaron marchitas',
    });
    expect(r.body.intent_detected).toBe('human_handoff');
    expect(r.body.escalated).toBe(true);
  });

  it('POST /api/webhook rejects invalid HMAC in production', async () => {
    const orig = process.env.NODE_ENV;
    const origSecret = process.env.KAPSO_WEBHOOK_SECRET;
    process.env.NODE_ENV = 'production';
    process.env.KAPSO_WEBHOOK_SECRET = 'shhh';
    const app2 = createApp();
    const r = await request(app2).post('/api/webhook')
      .set('Content-Type', 'application/json')
      .set('X-Kapso-Signature', 'sha256=bogus')
      .send({ from: '+5491150000000', text: { body: 'hola' } });
    expect(r.status).toBe(401);
    process.env.NODE_ENV = orig;
    process.env.KAPSO_WEBHOOK_SECRET = origSecret;
  });

  it('GET /admin-api/metrics returns kpis', async () => {
    const r = await request(app).get('/admin-api/metrics');
    expect(r.status).toBe(200);
    expect(r.body.kpis).toBeDefined();
    expect(typeof r.body.kpis.conversations_total).toBe('number');
    expect(typeof r.body.kpis.lessons_booked).toBe('number');
  });

  it('GET /admin-api/lessons returns upcoming deliveries', async () => {
    const r = await request(app).get('/admin-api/lessons');
    expect(r.body.ok).toBe(true);
    expect(Array.isArray(r.body.lessons)).toBe(true);
  });

  it('GET /admin-api/students returns clients list', async () => {
    const r = await request(app).get('/admin-api/students');
    expect(r.body.ok).toBe(true);
    expect(Array.isArray(r.body.students)).toBe(true);
    expect(r.body.students.length).toBeGreaterThan(0);
  });

  it('GET /admin-api/config returns tenant with productos', async () => {
    const r = await request(app).get('/admin-api/config');
    expect(r.body.tenant.nombre).toContain('Camelia');
    expect(Array.isArray(r.body.tenant.productos)).toBe(true);
    expect(r.body.tenant.productos.length).toBeGreaterThan(0);
  });
});
