import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.usuario.findMany({
      select: {
        id: true,
        email: true,
        nombre: true,
        rol: true,
        descripcion: true,
        urlImagen: true,
        createdAt: true,
      },
    });
  }

  async findOne(id: number) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        nombre: true,
        rol: true,
        descripcion: true,
        urlImagen: true,
        intereses: {
          select: { interes: true },
        },
        createdAt: true,
      },
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    return {
      ...usuario,
      intereses: (usuario as any).intereses ? (usuario as any).intereses.map((i: any) => i.interes) : [],
    };
  }

  async remove(id: number) {
    await this.findOne(id); // Verifica que existe
    return this.prisma.usuario.delete({
      where: { id },
    });
  }

  async update(id: number, dto: UpdateUsuarioDto) {
    await this.findOne(id); // lanza NotFound si no existe

    const data: any = {};
    if (dto.nombre !== undefined) data.nombre = dto.nombre;
    if (dto.descripcion !== undefined) data.descripcion = dto.descripcion;
    if (dto.urlImagen !== undefined) data.urlImagen = dto.urlImagen;

    return this.prisma.usuario.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        nombre: true,
        descripcion: true,
        rol: true,
        urlImagen: true,
      },
    });
  }
}
