import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Communities (e2e)', () => {
  let app: INestApplication;

  const body = { name: 'Nairobi Coders', description: 'Dev meetup', type: 'public' };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api'); // must match main.ts
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /api/communities creates a community (201)', async () => {
    const res = await request(app.getHttpServer()).post('/api/communities').send(body).expect(201);
    expect(res.body).toMatchObject(body);
    expect(res.body.id).toBeDefined();
    expect(res.body.createdAt).toBeDefined();
  });

  it('POST /api/communities returns 400 for an invalid body', async () => {
    await request(app.getHttpServer()).post('/api/communities').send({ name: 'x' }).expect(400);
  });

  it('GET /api/communities lists and filters by search (200)', async () => {
    await request(app.getHttpServer()).post('/api/communities').send(body);
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({ ...body, name: 'Kalobeyei Youth' });

    const all = await request(app.getHttpServer()).get('/api/communities').expect(200);
    expect(all.body).toHaveLength(2);

    const filtered = await request(app.getHttpServer()).get('/api/communities?search=kalo').expect(200);
    expect(filtered.body).toHaveLength(1);
    expect(filtered.body[0].name).toBe('Kalobeyei Youth');

    const none = await request(app.getHttpServer()).get('/api/communities?search=zzz').expect(200);
    expect(none.body).toEqual([]);
  });

  it('GET /api/communities/:id returns the community (200)', async () => {
    const created = await request(app.getHttpServer()).post('/api/communities').send(body);
    const res = await request(app.getHttpServer()).get(`/api/communities/${created.body.id}`).expect(200);
    expect(res.body.id).toBe(created.body.id);
  });

  it('GET /api/communities/:id returns 404 when missing', async () => {
    await request(app.getHttpServer()).get('/api/communities/nope').expect(404);
  });
});
