import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EventosService as DtoEventosService } from './dto/eventos.service';

@Injectable()
export class EventosService extends DtoEventosService {
  constructor(prisma: PrismaService) {
    super(prisma);
  }
}
