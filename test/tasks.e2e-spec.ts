import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { randomUUID } from 'crypto';
import { AppModule } from '../src/app.module';
import {describe, beforeEach, jest, it,expect, beforeAll, afterAll} from '@jest/globals'

describe('Tasks (e2e)', () => {
  let app: INestApplication;

  // TODO setup (Bagian C): ketik beforeAll dan afterAll dari TP-4 di sini,
  // dengan isian (a) dan (b) sesuai jawaban TP Anda.

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
  }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  await app.init();
  });
  afterAll(async () => {
    await app.close();
  });


  // TODO tes 401 (Bagian C): ganti baris it.todo di bawah ini dengan tes 401 dari Jurnal.
  it('GET /tasks tanpa token menghasilkan 401', async () => {
    await request(app.getHttpServer())
      .get('/tasks')
      .expect(401);
  });

  // TODO alur lengkap (Bagian C): ganti baris it.todo di bawah ini dengan tes alur lengkap dari Jurnal.
  it('register lalu GET /tasks mengembalikan array', async () => {
    // TODO: Arrange
    // Buat email unik dan register user untuk mendapatkan access token
    
  
      let createdTaskId: string;
      const email = `e2e_${Date.now()}@example.com`
      const reg = await request(app.getHttpServer())
        .post('/auth/register')
        .send({ email, password: "password123" })
        .expect(201);
      const token = reg.body.accessToken
      const res = await request(app.getHttpServer())
      .get("/tasks")
      .set("Authorization", `Bearer ${token}`)
      expect(Array.isArray(res.body)).toBe(true)
      expect(res.status).toBe(200)
      

  });

});
