/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateParcheDto } from './dto/create-parche.dto';
import { UpdateParcheDto } from './dto/update-parche.dto';

@Injectable()
export class ParchesService {
  constructor(private prisma: PrismaService) {}

  async create(createParcheDto: CreateParcheDto) {
    return this.prisma.parche.create({
      data: {
        nombre: createParcheDto.nombre,
        descripcion: createParcheDto.descripcion,
        creadorId: createParcheDto.creadorId,
      },
      include: {
        creador: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
        miembros: {
          include: {
            usuario: {
              select: {
                id: true,
                nombre: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.parche.findMany({
      include: {
        creador: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
        miembros: {
          include: {
            usuario: {
              select: {
                id: true,
                nombre: true,
                email: true,
              },
            },
          },
        },
        _count: {
          select: {
            miembros: true,
            // eventos removed from schema
          },
        },
      },
    });
  }

  async findOne(id: number) {
    const parche = await this.prisma.parche.findUnique({
      where: { id },
      include: {
        creador: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
        miembros: {
          include: {
            usuario: {
              select: {
                id: true,
                nombre: true,
                email: true,
              },
            },
          },
        },
        // eventos relation removed from schema
      },
    });

    if (!parche) {
      throw new NotFoundException(`Parche con ID ${id} no encontrado`);
    }

    return parche;
  }

  async update(id: number, updateParcheDto: UpdateParcheDto) {
    await this.findOne(id); // Verificar que existe

    return this.prisma.parche.update({
      where: { id },
      data: updateParcheDto,
      include: {
        creador: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
        miembros: {
          include: {
            usuario: {
              select: {
                id: true,
                nombre: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id); // Verificar que existe

    return this.prisma.parche.delete({
      where: { id },
    });
  }

  async agregarMiembro(parcheId: number, usuarioId: number) {
    return this.prisma.usuarioParche.create({
      data: {
        parcheId,
        usuarioId,
      },
      include: {
        usuario: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
        parche: true,
      },
    });
  }

  async eliminarMiembro(parcheId: number, usuarioId: number) {
    return this.prisma.usuarioParche.delete({
      where: {
        usuarioId_parcheId: {
          usuarioId,
          parcheId,
        },
      },
    });
  }
}
