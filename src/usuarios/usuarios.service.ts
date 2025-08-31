import { Inject, Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import type { IUsuariosRepository } from './interface/usuarios.interface';
import { USUARIOS_REPOSITORY } from './tokens/usuarios.tokens';
import { UsuarioValidacaoService } from './application/usuario-validacao.service';

@Injectable()
export class UsuariosService {
  constructor(
    @Inject(USUARIOS_REPOSITORY)
    private readonly usuariosRepo: IUsuariosRepository,
    private usuarioValidacao: UsuarioValidacaoService,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    await this.usuarioValidacao.validarCriacao(createUsuarioDto);

    return await this.usuariosRepo.create(createUsuarioDto);
  }

  async findAll() {
    return await this.usuariosRepo.findAll();
  }

  async findOne(id: number) {
    return await this.usuariosRepo.findById(id);
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return await this.usuariosRepo.update(id, updateUsuarioDto);
  }

  async remove(id: number) {
    return await this.usuariosRepo.delete(id);
  }
}
