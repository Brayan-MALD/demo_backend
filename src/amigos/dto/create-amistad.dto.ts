import { IsNumber } from 'class-validator';

export class CreateAmistadDto {
  @IsNumber()
  usuarioEnviaId: number;

  @IsNumber()
  usuarioRecibeId: number;
}