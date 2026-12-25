import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { AppModule } from '../../app.module.js';

describe('DestinasiController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();

    await app.init();
  });

  it('GET /destinasi harus mengembalikan status 200 dan array', async () => {
    const response = await request(app.getHttpServer())
      .get('/destinasi')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });

  it('POST /destinasi tanpa token harus ditolak (401)', async () => {
    await request(app.getHttpServer())
      .post('/destinasi')
      .send({
        nama: 'Bukit Merese',
        kategori: 'Pantai',
        hargaTiket: 10000,
      })
      .expect(401);
  });

  afterAll(async () => {
    await app.close();
  });
});
