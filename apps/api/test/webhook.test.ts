import request from 'supertest';
import { createApp } from '../src/app';

jest.mock('../src/llm/client', () => ({
  generateBotReply: jest.fn().mockResolvedValue('respuesta mock del bot'),
  analyzeReference: jest.fn().mockResolvedValue({ documentGuess: 'comprobante_pago', notes: 'mock' }),
}));

describe('ManejAR API', () => {
  const app = createApp();

  it('GET / returns ok health with ManejAR data', async () => {
    const r = await request(app).get('/');
    expect(r.status).toBe(200);
    expect(r.body.ok).toBe(true);
    expect(r.body.product).toBe('ManejAR');
    expect(r.body.demo_business).toContain('Via Libre');
  });

  it('POST /api/test returns bot response for quote_request', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150000000', message: 'cuanto sale el paquete de 10 clases',
    });
    expect(r.status).toBe(200);
    expect(r.body.bot_response).toBeTruthy();
    expect(r.body.intent_detected).toBe('quote_request');
    expect(r.body.quote).not.toBeNull();
  });

  it('POST /api/test detects book_lesson intent', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150001111', message: 'quiero agendar mi primera clase para el martes',
    });
    expect(r.status).toBe(200);
    expect(r.body.intent_detected).toBe('book_lesson');
  });

  it('POST /api/test detects exam_info intent', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150002222', message: 'cuando rindo el examen practico de licencia',
    });
    expect(r.body.intent_detected).toBe('exam_info');
  });

  it('POST /api/test detects check_progress intent', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150003333', message: 'cuantas clases me quedan?',
    });
    expect(r.body.intent_detected).toBe('check_progress');
  });

  it('POST /api/test detects human_handoff and escalates', async () => {
    const r = await request(app).post('/api/test').send({
      phone: '+5491150009999', message: 'tengo una queja, quiero hablar con la directora',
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

  it('GET /admin-api/metrics returns kpis with school fields', async () => {
    const r = await request(app).get('/admin-api/metrics');
    expect(r.status).toBe(200);
    expect(r.body.kpis).toBeDefined();
    expect(typeof r.body.kpis.conversations_total).toBe('number');
    expect(typeof r.body.kpis.lessons_booked).toBe('number');
    expect(typeof r.body.kpis.students_total).toBe('number');
  });

  it('GET /admin-api/lessons returns upcoming lessons', async () => {
    const r = await request(app).get('/admin-api/lessons');
    expect(r.body.ok).toBe(true);
    expect(Array.isArray(r.body.lessons)).toBe(true);
  });

  it('GET /admin-api/students returns students list', async () => {
    const r = await request(app).get('/admin-api/students');
    expect(r.body.ok).toBe(true);
    expect(Array.isArray(r.body.students)).toBe(true);
    expect(r.body.students.length).toBeGreaterThan(0);
  });

  it('GET /admin-api/exams returns exam slots', async () => {
    const r = await request(app).get('/admin-api/exams');
    expect(r.body.ok).toBe(true);
    expect(Array.isArray(r.body.exams)).toBe(true);
  });

  it('GET /admin-api/config returns tenant with instructores', async () => {
    const r = await request(app).get('/admin-api/config');
    expect(r.body.tenant.nombre).toContain('Via Libre');
    expect(Array.isArray(r.body.tenant.instructores)).toBe(true);
    expect(r.body.tenant.instructores.length).toBeGreaterThan(0);
  });
});
