
import { Module } from '@nestjs/common';
import { DestinasiController } from './destinasi.controller.js';
import { DestinasiService } from './destinasi.service.js';
import { DestinasiResolver } from './destinasi.resolver.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],
  controllers: [DestinasiController],
  providers: [DestinasiService, DestinasiResolver],
})
export class DestinasiModule {}
