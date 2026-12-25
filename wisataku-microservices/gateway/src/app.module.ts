import { Module } from '@nestjs/common';
import { DestinasiGatewayModule } from './destinasi/destinasi.module.js';

@Module({
  imports: [DestinasiGatewayModule],
})
export class AppModule {}