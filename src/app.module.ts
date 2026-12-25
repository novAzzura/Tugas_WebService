
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { DestinasiModule } from './destinasi/destinasi.module.js';
import { UlasanResolver } from './ulasan/ulasan.resolver.js';
import { GraphQLModule } from '@nestjs/graphql'; 
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({ 
      driver: ApolloDriver, 
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'), 
      sortSchema: true, 
    }), 

    PrismaModule,
    DestinasiModule,
    UlasanResolver
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
