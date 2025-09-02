import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from '../dto/create-usuario.dto';
import { UpdateUsuarioDto } from '../dto/update-usuario.dto';
import { PrismaService } from '../../infra/database/prisma.service';
import type { Usuario } from '@prisma/client';
import type { IUsuariosRepository } from '../interface/usuarios.interface';

@Injectable()
class UsuariosRepository implements IUsuariosRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUsuarioDto): Promise<Usuario> {
    const usuario = await this.prisma.usuario.create({
      data,
    });
    return usuario;
  }

  async findAll(): Promise<Usuario[]> {
    return this.prisma.usuario.findMany();
  }

  async findById(id: number): Promise<Usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { id },
    });
  }

  async update(id: number, data: UpdateUsuarioDto): Promise<Usuario> {
    return this.prisma.usuario.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Usuario> {
    return this.prisma.usuario.delete({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<Usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { email },
    });
  }

  async findByPessoaId(pessoaId: number): Promise<Usuario | null> {
    return this.prisma.usuario.findFirst({
      where: { pessoaId },
    });
  }
}

export default UsuariosRepository;
