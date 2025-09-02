import {
  Injectable,
  Inject,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateUsuarioDto } from '../dto/create-usuario.dto';
import { USUARIOS_REPOSITORY } from '../tokens/usuarios.tokens';
import { PESSOAS_REPOSITORY } from '../../pessoas/tokens/pessoas.tokens';
import type { IUsuariosRepository } from '../interface/usuarios.interface';
import type { IPessoasRepository } from '../../pessoas/interface/pessoas.interface';

@Injectable()
export class UsuarioValidacaoService {
  constructor(
    @Inject(USUARIOS_REPOSITORY) private usuariosRepo: IUsuariosRepository,
    @Inject(PESSOAS_REPOSITORY) private pessoasRepo: IPessoasRepository,
  ) {}

  async validarCriacao(dto: CreateUsuarioDto) {
    await Promise.all([
      this.validarPessoaExiste(dto.pessoaId),
      this.validarEmailUnico(dto.email),
      this.validarPessoaJaTemUsuario(dto.pessoaId),
    ]);
  }

  private async validarPessoaExiste(pessoaId: number) {
    const pessoa = await this.pessoasRepo.findById(pessoaId);
    if (!pessoa)
      throw new NotFoundException(
        'Nenhuma pessoa encontrada para o ID fornecido',
      );
  }
  private async validarEmailUnico(email: string) {
    const usuario = await this.usuariosRepo.findByEmail(email);
    if (usuario) throw new ConflictException('Email já em uso');
  }

  private async validarPessoaJaTemUsuario(pessoaId: number) {
    const usuario = await this.usuariosRepo.findByPessoaId(pessoaId);
    if (usuario)
      throw new ConflictException('Essa pessoa já possui um usuário associado');
  }
}
