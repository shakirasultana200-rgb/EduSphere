const test = require('node:test'); const assert = require('node:assert/strict'); const request = require('supertest'); const app = require('../app');
test('unknown API routes return JSON 404', async () => { const response = await request(app).get('/api/not-a-route'); assert.equal(response.status, 404); assert.ok(response.body.message); });
test('protected dashboard requires a token', async () => { const response = await request(app).get('/api/dashboard'); assert.equal(response.status, 401); });
