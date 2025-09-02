import { Usuario } from '@prisma/client';
import { CreateUsuarioDto } from '../dto/create-usuario.dto';
import { UpdateUsuarioDto } from '../dto/update-usuario.dto';

export interface IUsuariosRepository {
  create(data: CreateUsuarioDto): Promise<Usuario>;
  findAll(): Promise<Usuario[]>;
  findById(id: number): Promise<Usuario | null>;
  update(id: number, data: UpdateUsuarioDto): Promise<Usuario>;
  delete(id: number): Promise<Usuario>;
  findByEmail(email: string): Promise<Usuario | null>;
  findByPessoaId(pessoaId: number): Promise<Usuario | null>;
}
