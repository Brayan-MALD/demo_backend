import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateParcheDto {
  @IsString()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsNumber()
  creadorId: number;
}
