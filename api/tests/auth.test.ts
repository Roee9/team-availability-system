import request from 'supertest';
import app from '../src/index';

describe('Auth', () => {
  it('401 for wrong password', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'roee', password: 'nope' });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error');
  });

  it('sets httpOnly cookie on valid login', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'roee', password: 'pass1234' });

    expect(res.status).toBe(200);
    const cookies = res.headers['set-cookie'] || [];
    const cookieArray = Array.isArray(cookies) ? cookies : [cookies];
    const authCookie = cookieArray.find((c: string) => c.startsWith('auth='));
    expect(authCookie).toBeDefined();
    expect(authCookie).toMatch(/HttpOnly/i);
  });
}); 