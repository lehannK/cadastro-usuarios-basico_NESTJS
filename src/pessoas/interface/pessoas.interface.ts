import { Pessoa } from '@prisma/client';
import { CreatePessoaDto } from '../dto/create-pessoa.dto';
import { UpdatePessoaDto } from '../dto/update-pessoa.dto';

export interface IPessoasRepository {
  create(data: CreatePessoaDto): Promise<Pessoa>;
  findAll(): Promise<Pessoa[]>;
  findById(id: number): Promise<Pessoa | null>;
  findByPublicId(publicId: string): Promise<Pessoa | null>;
  update(id: number, data: UpdatePessoaDto): Promise<Pessoa>;
  delete(id: number): Promise<Pessoa>;
  exists(id: number): Promise<boolean>;
}
