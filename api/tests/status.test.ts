import request from 'supertest';
import app from '../src/index';

async function loginAgent() {
  const agent = request.agent(app);
  const res = await agent
    .post('/auth/login')
    .send({ username: 'roee', password: 'pass1234' });
  expect(res.status).toBe(200);
  return agent;
}

describe('Status', () => {
  it('updates my status and reflects in /me', async () => {
    const agent = await loginAgent();

    const upd = await agent.patch('/status').send({ status: 'OnVacation' });
    expect(upd.status).toBe(200);
    expect(upd.body?.status).toBe('OnVacation');

    const me = await agent.get('/me');
    expect(me.status).toBe(200);
    expect(me.body?.status).toBe('OnVacation');
  });

  it('rejects unauthenticated PATCH /status', async () => {
    const res = await request(app).patch('/status').send({ status: 'WorkingRemotely' });
    expect(res.status).toBe(401);
  });
}); 