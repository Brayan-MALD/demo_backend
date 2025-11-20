import { IsEnum } from 'class-validator';
import { EstadoAmistad } from '@prisma/client';

export class UpdateAmistadDto {
  @IsEnum(EstadoAmistad)
  estado: EstadoAmistad;
}
