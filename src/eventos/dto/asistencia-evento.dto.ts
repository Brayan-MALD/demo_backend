import { IsEnum, IsNumber } from 'class-validator';
import { EstadoAsistencia } from '@prisma/client';

export class AsistenciaEventoDto {
  @IsNumber()
  usuarioId: number;

  @IsEnum(EstadoAsistencia)
  estado: EstadoAsistencia;
}