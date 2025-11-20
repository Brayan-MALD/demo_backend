import { IsString, IsEnum, IsOptional } from 'class-validator';
import { TipoLugar } from '@prisma/client';

export class CreateLugarDto {
  @IsString()
  nombre: string;

  @IsString()
  direccion: string;

  @IsEnum(TipoLugar)
  tipo: TipoLugar;

  @IsString()
  @IsOptional()
  coordenadas?: string;
}