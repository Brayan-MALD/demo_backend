import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Delete, 
  ValidationPipe,
  ParseIntPipe 
} from '@nestjs/common';
import { AmigosService } from './amigos.service';
import { CreateAmistadDto } from './dto/create-amistad.dto';
import { UpdateAmistadDto } from './dto/update-amistad.dto';

@Controller('amigos')
export class AmigosController {
  constructor(private readonly amigosService: AmigosService) {}

  @Post('solicitud')
  enviarSolicitud(@Body(ValidationPipe) createAmistadDto: CreateAmistadDto) {
    return this.amigosService.enviarSolicitud(createAmistadDto);
  }

  @Post('solicitud/:id/responder')
  responderSolicitud(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateAmistadDto: UpdateAmistadDto
  ) {
    return this.amigosService.responderSolicitud(id, updateAmistadDto);
  }

  @Get('usuario/:usuarioId/solicitudes-pendientes')
  obtenerSolicitudesPendientes(@Param('usuarioId', ParseIntPipe) usuarioId: number) {
    return this.amigosService.obtenerSolicitudesPendientes(usuarioId);
  }

  @Get('usuario/:usuarioId/amigos')
  obtenerAmigos(@Param('usuarioId', ParseIntPipe) usuarioId: number) {
    return this.amigosService.obtenerAmigos(usuarioId);
  }

  @Get('usuario/:usuarioId/estadisticas')
  obtenerEstadisticas(@Param('usuarioId', ParseIntPipe) usuarioId: number) {
    return this.amigosService.obtenerEstadisticasAmistades(usuarioId);
  }

  @Get('relacion/:usuarioId1/:usuarioId2')
  obtenerAmistadEntreUsuarios(
    @Param('usuarioId1', ParseIntPipe) usuarioId1: number,
    @Param('usuarioId2', ParseIntPipe) usuarioId2: number
  ) {
    return this.amigosService.obtenerAmistadEntreUsuarios(usuarioId1, usuarioId2);
  }

  @Delete(':id')
  eliminarAmistad(@Param('id', ParseIntPipe) id: number) {
    return this.amigosService.eliminarAmistad(id);
  }
}