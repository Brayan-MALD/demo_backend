import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '.././prisma/prisma.service';
import { CreateAmistadDto } from './dto/create-amistad.dto';
import { UpdateAmistadDto } from './dto/update-amistad.dto';

@Injectable()
export class AmigosService {
  constructor(private prisma: PrismaService) {}

  async enviarSolicitud(createAmistadDto: CreateAmistadDto) {
    // Verificar que no exista ya la amistad
    const amistadExistente = await this.prisma.amistad.findFirst({
      where: {
        OR: [
          {
            usuarioEnviaId: createAmistadDto.usuarioEnviaId,
            usuarioRecibeId: createAmistadDto.usuarioRecibeId,
          },
          {
            usuarioEnviaId: createAmistadDto.usuarioRecibeId,
            usuarioRecibeId: createAmistadDto.usuarioEnviaId,
          },
        ],
      },
    });

    if (amistadExistente) {
      throw new ConflictException('Ya existe una solicitud de amistad entre estos usuarios');
    }

    // Verificar que los usuarios existen
    const usuarioEnvia = await this.prisma.usuario.findUnique({
      where: { id: createAmistadDto.usuarioEnviaId },
    });

    const usuarioRecibe = await this.prisma.usuario.findUnique({
      where: { id: createAmistadDto.usuarioRecibeId },
    });

    if (!usuarioEnvia || !usuarioRecibe) {
      throw new NotFoundException('Uno o ambos usuarios no existen');
    }

    return this.prisma.amistad.create({
      data: {
        usuarioEnviaId: createAmistadDto.usuarioEnviaId,
        usuarioRecibeId: createAmistadDto.usuarioRecibeId,
        estado: 'PENDIENTE',
      },
      include: {
        usuarioEnvia: {
          select: {
            id: true,
            nombre: true,
            email: true,
            descripcion: true,
            urlImagen: true,
          },
        },
        usuarioRecibe: {
          select: {
            id: true,
            nombre: true,
            email: true,
            descripcion: true,
            urlImagen: true,
          },
        },
      },
    });
  }

  async responderSolicitud(id: number, updateAmistadDto: UpdateAmistadDto) {
    const amistad = await this.prisma.amistad.findUnique({
      where: { id },
    });

    if (!amistad) {
      throw new NotFoundException('Solicitud de amistad no encontrada');
    }

    return this.prisma.amistad.update({
      where: { id },
      data: {
        estado: updateAmistadDto.estado,
      },
      include: {
        usuarioEnvia: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
        usuarioRecibe: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
      },
    });
  }

  async obtenerSolicitudesPendientes(usuarioId: number) {
    return this.prisma.amistad.findMany({
      where: {
        usuarioRecibeId: usuarioId,
        estado: 'PENDIENTE',
      },
      include: {
        usuarioEnvia: {
          select: {
            id: true,
            nombre: true,
            email: true,
            descripcion: true,
            urlImagen: true,
          },
        },
      },
    });
  }

  async obtenerAmigos(usuarioId: number) {
    const amistadesAceptadas = await this.prisma.amistad.findMany({
      where: {
        OR: [
          { usuarioEnviaId: usuarioId, estado: 'ACEPTADA' },
          { usuarioRecibeId: usuarioId, estado: 'ACEPTADA' },
        ],
      },
      include: {
        usuarioEnvia: {
          select: {
            id: true,
            nombre: true,
            email: true,
            descripcion: true,
            urlImagen: true,
            intereses: { select: { interes: true } },
          },
        },
        usuarioRecibe: {
          select: {
            id: true,
            nombre: true,
            email: true,
            descripcion: true,
            urlImagen: true,
            intereses: { select: { interes: true } },
          },
        },
      },
    });

    // Formatear respuesta para mostrar solo los amigos (no la relación)
    return amistadesAceptadas.map(amistad => {
      const amigo = amistad.usuarioEnviaId === usuarioId
        ? (amistad as any).usuarioRecibe
        : (amistad as any).usuarioEnvia;
      
      return {
        ...amigo,
        fechaAmistad: amistad.createdAt,
      };
    });
  }

  async eliminarAmistad(id: number) {
    const amistad = await this.prisma.amistad.findUnique({
      where: { id },
    });

    if (!amistad) {
      throw new NotFoundException('Amistad no encontrada');
    }

    return this.prisma.amistad.delete({
      where: { id },
    });
  }

  async obtenerAmistadEntreUsuarios(usuarioId1: number, usuarioId2: number) {
    return this.prisma.amistad.findFirst({
      where: {
        OR: [
          {
            usuarioEnviaId: usuarioId1,
            usuarioRecibeId: usuarioId2,
          },
          {
            usuarioEnviaId: usuarioId2,
            usuarioRecibeId: usuarioId1,
          },
        ],
      },
      include: {
        usuarioEnvia: {
          select: {
            id: true,
            nombre: true,
          },
        },
        usuarioRecibe: {
          select: {
            id: true,
            nombre: true,
          },
        },
      },
    });
  }

  async obtenerEstadisticasAmistades(usuarioId: number) {
    const [totalAmigos, solicitudesPendientes, solicitudesEnviadas] = await Promise.all([
      this.prisma.amistad.count({
        where: {
          OR: [
            { usuarioEnviaId: usuarioId, estado: 'ACEPTADA' },
            { usuarioRecibeId: usuarioId, estado: 'ACEPTADA' },
          ],
        },
      }),
      this.prisma.amistad.count({
        where: {
          usuarioRecibeId: usuarioId,
          estado: 'PENDIENTE',
        },
      }),
      this.prisma.amistad.count({
        where: {
          usuarioEnviaId: usuarioId,
          estado: 'PENDIENTE',
        },
      }),
    ]);

    return {
      totalAmigos,
      solicitudesPendientes,
      solicitudesEnviadas,
    };
  }
}