import { Module } from '@nestjs/common';
import { ParchesService } from './parches.service';
import { ParchesController } from './parches.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ParchesController],
  providers: [ParchesService],
  exports: [ParchesService],
})
export class ParchesModule {}
