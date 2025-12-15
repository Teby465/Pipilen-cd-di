const request = require('supertest');
const app = require('../src/app');

describe('Integration Tests', () => {
  test('Full API workflow', async () => {
    // Test health check
    const healthResponse = await request(app).get('/health');
    expect(healthResponse.status).toBe(200);

    // Test main endpoint
    const mainResponse = await request(app).get('/');
    expect(mainResponse.status).toBe(200);
    expect(mainResponse.body.message).toContain('Pipeline CI/CD');

    // Test API endpoint
    const apiResponse = await request(app)
      .post('/api/test')
      .send({ name: 'Pipeline' });
    
    expect(apiResponse.status).toBe(200);
    expect(apiResponse.body.message).toBe('Hola Pipeline!');
  });
});