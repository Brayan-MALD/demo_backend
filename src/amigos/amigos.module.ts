import { Module } from '@nestjs/common';
import { AmigosService } from './amigos.service';
import { AmigosController } from './amigos.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [AmigosController],
  providers: [AmigosService],
  exports: [AmigosService],
})
export class AmigosModule {}