import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLugarDto } from './dto/create-lugar.dto';
import { UpdateLugarDto } from './dto/update-lugar.dto';
import { CreatePrecioDto } from './dto/create-precio.dto';

@Injectable()
export class LugaresService {
  constructor(private prisma: PrismaService) {}

  async create(createLugarDto: CreateLugarDto) {
    return this.prisma.lugar.create({
      data: {
        nombre: createLugarDto.nombre,
        direccion: createLugarDto.direccion,
        tipo: createLugarDto.tipo,
        coordenadas: createLugarDto.coordenadas,
      },
      include: {
        precios: true,
        favoritos: true,
      },
    });
  }

  async findAll() {
    return this.prisma.lugar.findMany({
      include: {
        precios: true,
        _count: {
          select: {
            // eventos removed from schema
            favoritos: true,
          },
        },
      },
    });
  }

  async findOne(id: number) {
    const lugar = await this.prisma.lugar.findUnique({
      where: { id },
      include: {
        precios: true,
        // eventos relation removed from schema
        favoritos: {
          include: {
            usuario: {
              select: {
                id: true,
                nombre: true,
              },
            },
          },
        },
      },
    });

    if (!lugar) {
      throw new NotFoundException(`Lugar con ID ${id} no encontrado`);
    }

    return lugar;
  }

  async update(id: number, updateLugarDto: UpdateLugarDto) {
    await this.findOne(id);
    
    return this.prisma.lugar.update({
      where: { id },
      data: updateLugarDto,
      include: {
        precios: true,
        // eventos removed from schema
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    
    return this.prisma.lugar.delete({
      where: { id },
    });
  }

  async agregarPrecio(createPrecioDto: CreatePrecioDto) {
    return this.prisma.precio.create({
      data: {
        lugarId: createPrecioDto.lugarId,
        concepto: createPrecioDto.concepto,
        valor: createPrecioDto.valor,
        moneda: createPrecioDto.moneda || 'COP',
      },
      include: {
        lugar: true,
      },
    });
  }

  async eliminarPrecio(id: number) {
    return this.prisma.precio.delete({
      where: { id },
    });
  }

  async agregarFavorito(lugarId: number, usuarioId: number) {
    return this.prisma.usuarioLugarFavorito.create({
      data: {
        lugarId,
        usuarioId,
      },
      include: {
        lugar: true,
        usuario: {
          select: {
            id: true,
            nombre: true,
          },
        },
      },
    });
  }

  async eliminarFavorito(lugarId: number, usuarioId: number) {
    return this.prisma.usuarioLugarFavorito.delete({
      where: {
        usuarioId_lugarId: {
          usuarioId,
          lugarId,
        },
      },
    });
  }

  async findByTipo(tipo: string) {
    return this.prisma.lugar.findMany({
      where: {
        tipo: tipo as any,
      },
      include: {
        precios: true,
        _count: {
          select: {
            favoritos: true,
          },
        },
      },
    });
  }
}
