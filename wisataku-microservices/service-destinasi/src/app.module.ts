import { Module } from '@nestjs/common';
import { DestinasiModule } from './destinasi/destinasi.module.js';

@Module({
  imports: [DestinasiModule],
})
export class AppModule {}