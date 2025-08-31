import { Injectable } from '@nestjs/common';
import { CreatePessoaDto } from '../dto/create-pessoa.dto';
import { UpdatePessoaDto } from '../dto/update-pessoa.dto';
import { PrismaService } from '../../infra/database/prisma.service';
import type { Pessoa } from '@prisma/client';
import type { IPessoasRepository } from '../interface/pessoas.interface';

@Injectable()
export class PessoasRepository implements IPessoasRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: CreatePessoaDto): Promise<Pessoa> {
    return await this.prisma.pessoa.create({
      data: {
        nome: data.nome,
        sobrenome: data.sobrenome,
      },
    });
  }

  async findAll(): Promise<Pessoa[]> {
    return this.prisma.pessoa.findMany();
  }

  async findById(id: number): Promise<Pessoa | null> {
    return this.prisma.pessoa.findUnique({
      where: { id },
    });
  }

  async findByPublicId(publicId: string): Promise<Pessoa | null> {
    return this.prisma.pessoa.findUnique({
      where: { publicId },
    });
  }

  async update(id: number, data: UpdatePessoaDto): Promise<Pessoa> {
    return this.prisma.pessoa.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Pessoa> {
    return this.prisma.pessoa.delete({
      where: { id },
    });
  }

  async exists(id: number): Promise<boolean> {
    const count = await this.prisma.pessoa.count({
      where: { id },
    });
    return count > 0;
  }
}
