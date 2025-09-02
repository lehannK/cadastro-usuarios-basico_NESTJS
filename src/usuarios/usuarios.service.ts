import { Injectable, Inject } from '@nestjs/common';
import { HashUtil } from 'src/infra/common/utils/password.util';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { USUARIOS_REPOSITORY } from './tokens/usuarios.tokens';
import { UsuarioValidacaoService } from './application/usuario-validacao.service';
import type { IUsuariosRepository } from './interface/usuarios.interface';

@Injectable()
export class UsuariosService {
  constructor(
    @Inject(USUARIOS_REPOSITORY)
    private readonly usuariosRepo: IUsuariosRepository,
    private readonly usuarioValidacao: UsuarioValidacaoService,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    await this.usuarioValidacao.validarCriacao(createUsuarioDto);

    const hashedPassword = await HashUtil.hashPassword(createUsuarioDto.senha);
    createUsuarioDto.senha = hashedPassword;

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
