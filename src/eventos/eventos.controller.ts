import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  ValidationPipe,
  ParseIntPipe 
} from '@nestjs/common';
import { EventosService } from './eventos.service';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { AsistenciaEventoDto } from './dto/asistencia-evento.dto';

@Controller('eventos')
export class EventosController {
  constructor(private readonly eventosService: EventosService) {}

  @Post()
  create(@Body(ValidationPipe) createEventoDto: CreateEventoDto) {
    return this.eventosService.create(createEventoDto);
  }

  @Get()
  findAll() {
    return this.eventosService.findAll();
  }

  @Get('proximos')
  findProximos() {
    return this.eventosService.findProximos();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.eventosService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body(ValidationPipe) updateEventoDto: UpdateEventoDto
  ) {
    return this.eventosService.update(id, updateEventoDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.eventosService.remove(id);
  }

  @Post(':id/asistencia')
  gestionarAsistencia(
    @Param('id', ParseIntPipe) eventoId: number,
    @Body(ValidationPipe) asistenciaDto: AsistenciaEventoDto
  ) {
    return this.eventosService.gestionarAsistencia(eventoId, asistenciaDto);
  }

  @Post(':id/parches/:parcheId')
  agregarAParche(
    @Param('id', ParseIntPipe) eventoId: number,
    @Param('parcheId', ParseIntPipe) parcheId: number
  ) {
    return this.eventosService.agregarAParche(eventoId, parcheId);
  }

  @Delete(':id/parches/:parcheId')
  eliminarDeParche(
    @Param('id', ParseIntPipe) eventoId: number,
    @Param('parcheId', ParseIntPipe) parcheId: number
  ) {
    return this.eventosService.eliminarDeParche(eventoId, parcheId);
  }
}