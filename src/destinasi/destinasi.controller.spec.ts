import { Test, TestingModule } from '@nestjs/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { DestinasiController } from './destinasi.controller.js';
import { DestinasiService } from './destinasi.service.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

describe('DestinasiController', () => {
  let controller: DestinasiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DestinasiController],
      providers: [
        {
          provide: DestinasiService,
          useValue: {},
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({
        canActivate: () => true,
      })
      .compile();

    controller = module.get<DestinasiController>(
      DestinasiController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
