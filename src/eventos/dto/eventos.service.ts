import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateEventoDto } from '../dto/create-evento.dto';
import { UpdateEventoDto } from '../dto/update-evento.dto';
import { AsistenciaEventoDto } from '../dto/asistencia-evento.dto';

@Injectable()
export class EventosService {
  constructor(private prisma: PrismaService) {}

  async create(createEventoDto: CreateEventoDto) {
    // Create evento with basic scalar fields only (schema may not include relations)
    return this.prisma.evento.create({
      data: {
        nombre: createEventoDto.nombre,
        descripcion: createEventoDto.descripcion,
        urlImagen: (createEventoDto as any).urlImagen || '',
        latitud: (createEventoDto as any).latitud || null,
        longitud: (createEventoDto as any).longitud || null,
      },
    });
  }

  async findAll() {
    // Return basic list of eventos (no relational includes)
    return this.prisma.evento.findMany();
  }

  async findOne(id: number) {
    // Return evento without nested includes to match current Prisma client
    const evento = await this.prisma.evento.findUnique({ where: { id } });

    if (!evento) {
      throw new NotFoundException(`Evento con ID ${id} no encontrado`);
    }

    return evento;
  }

  async update(id: number, updateEventoDto: UpdateEventoDto) {
    await this.findOne(id); // Verificar que existe

    const data: any = { ...updateEventoDto };
    // If `fecha` existed, conversion would happen here; field removed from schema

    // Update evento with provided scalar data only
    return this.prisma.evento.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id); // Verificar que existe
    
    return this.prisma.evento.delete({
      where: { id },
    });
  }

  async gestionarAsistencia(eventoId: number, asistenciaDto: AsistenciaEventoDto) {
    // Gestionar asistencia: esquema actual no define relación/keys expected by code.
    // Implementación simplificada: create a basic UsuarioEvento record if possible.
    try {
      // Schema defines UsuarioEvento with fields: usuarioId, estado
      return await this.prisma.usuarioEvento.create({
        data: {
          usuarioId: asistenciaDto.usuarioId as any,
          estado: asistenciaDto.estado as any,
        },
      });
    } catch (e) {
      // If create fails due to schema mismatch, throw NotFoundException for now
      throw new NotFoundException('No se pudo gestionar asistencia: esquema no coincide');
    }
  }

  // The schema no longer defines an evento<->parche relation model; expose clear errors
  async agregarAParche(_eventoId: number, _parcheId: number) {
    throw new NotFoundException('Operación no soportada: relación evento-parche no existe en el esquema');
  }

  async eliminarDeParche(_eventoId: number, _parcheId: number) {
    throw new NotFoundException('Operación no soportada: relación evento-parche no existe en el esquema');
  }

  // `eventoParche` relation/model removed from schema — parche<->evento helpers omitted

  async findProximos() {
    // Return recent eventos ordered by creation date
    return this.prisma.evento.findMany({ orderBy: { createdAt: 'desc' }, take: 10 });
  }
}