const request = require('supertest');
const app = require('./app');

describe('User Service API Tests', () => {
    
    // This test should pass because the /health endpoint exists
    it('GET /health should return 200 OK', async () => {
        const res = await request(app).get('/health');
        expect(res.statusCode).toEqual(200);
        expect(res.text).toBe('OK');
    });

    // RED PHASE: This test WILL FAIL because we haven't programmed this route yet!
    it('GET /api/users/1 should return user Alice', async () => {
        const res = await request(app).get('/api/users/1');
        expect(res.statusCode).toEqual(200);
        expect(res.body.name).toBe('Alice');
    });
});