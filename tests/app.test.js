const request = require('supertest');
const app = require('../src/app');

describe('Endpoints test', () => {
	test('GET / returns project string', async () => {
		const res = await request(app).get('/');
		expect(res.statusCode).toBe(200);
		expect(res.text).toBe('DevOps Final Project');
	}):

	test('GET /health returns status ok', async () => {
		const res = await request(app).get('/health');
		expect(res.statusCode).toBe(200);
		expect(res.body).toEqual({ status: 'ok' });
	});
});
