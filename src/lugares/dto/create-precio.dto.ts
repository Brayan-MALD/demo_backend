import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreatePrecioDto {
  @IsNumber()
  lugarId: number;

  @IsString()
  concepto: string;

  @IsNumber()
  valor: number;

  @IsString()
  @IsOptional()
  moneda?: string;
}