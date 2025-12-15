const request = require('supertest');
const app = require('../src/app');

describe('API Tests', () => {
  test('GET / should return welcome message', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Pipeline CI/CD funcionando!');
    expect(response.body.version).toBe('1.0.0');
  });

  test('GET /health should return status OK', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('OK');
    expect(typeof response.body.uptime).toBe('number');
  });

  test('POST /api/test should greet user', async () => {
    const response = await request(app)
      .post('/api/test')
      .send({ name: 'Juan' });
    
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Hola Juan!');
  });

  test('POST /api/test without name should use default', async () => {
    const response = await request(app)
      .post('/api/test')
      .send({});
    
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Hola Usuario!');
  });
});