import { PartialType } from '@nestjs/mapped-types';
import { CreateParcheDto } from './create-parche.dto';

export class UpdateParcheDto extends PartialType(CreateParcheDto) {}
