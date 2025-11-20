import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ValidationPipe,
  ParseIntPipe,
} from '@nestjs/common';
import { ParchesService } from './parches.service';
import { CreateParcheDto } from './dto/create-parche.dto';
import { UpdateParcheDto } from './dto/update-parche.dto';

@Controller('parches')
export class ParchesController {
  constructor(private readonly parchesService: ParchesService) {}

  @Post()
  create(@Body(ValidationPipe) createParcheDto: CreateParcheDto) {
    return this.parchesService.create(createParcheDto);
  }

  @Get()
  findAll() {
    return this.parchesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.parchesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateParcheDto: UpdateParcheDto,
  ) {
    return this.parchesService.update(id, updateParcheDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.parchesService.remove(id);
  }

  @Post(':id/miembros/:usuarioId')
  agregarMiembro(
    @Param('id', ParseIntPipe) parcheId: number,
    @Param('usuarioId', ParseIntPipe) usuarioId: number,
  ) {
    return this.parchesService.agregarMiembro(parcheId, usuarioId);
  }

  @Delete(':id/miembros/:usuarioId')
  eliminarMiembro(
    @Param('id', ParseIntPipe) parcheId: number,
    @Param('usuarioId', ParseIntPipe) usuarioId: number,
  ) {
    return this.parchesService.eliminarMiembro(parcheId, usuarioId);
  }
}
