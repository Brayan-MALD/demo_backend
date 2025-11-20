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
  Query 
} from '@nestjs/common';
import { LugaresService } from './lugares.service';
import { CreateLugarDto } from './dto/create-lugar.dto';
import { UpdateLugarDto } from './dto/update-lugar.dto';
import { CreatePrecioDto } from './dto/create-precio.dto';

@Controller('lugares')
export class LugaresController {
  constructor(private readonly lugaresService: LugaresService) {}

  @Post()
  create(@Body(ValidationPipe) createLugarDto: CreateLugarDto) {
    return this.lugaresService.create(createLugarDto);
  }

  @Get()
  findAll() {
    return this.lugaresService.findAll();
  }

  @Get('tipo/:tipo')
  findByTipo(@Param('tipo') tipo: string) {
    return this.lugaresService.findByTipo(tipo);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.lugaresService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body(ValidationPipe) updateLugarDto: UpdateLugarDto
  ) {
    return this.lugaresService.update(id, updateLugarDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.lugaresService.remove(id);
  }

  @Post('precios')
  agregarPrecio(@Body(ValidationPipe) createPrecioDto: CreatePrecioDto) {
    return this.lugaresService.agregarPrecio(createPrecioDto);
  }

  @Delete('precios/:id')
  eliminarPrecio(@Param('id', ParseIntPipe) id: number) {
    return this.lugaresService.eliminarPrecio(id);
  }

  @Post(':id/favoritos/:usuarioId')
  agregarFavorito(
    @Param('id', ParseIntPipe) lugarId: number,
    @Param('usuarioId', ParseIntPipe) usuarioId: number
  ) {
    return this.lugaresService.agregarFavorito(lugarId, usuarioId);
  }

  @Delete(':id/favoritos/:usuarioId')
  eliminarFavorito(
    @Param('id', ParseIntPipe) lugarId: number,
    @Param('usuarioId', ParseIntPipe) usuarioId: number
  ) {
    return this.lugaresService.eliminarFavorito(lugarId, usuarioId);
  }
}