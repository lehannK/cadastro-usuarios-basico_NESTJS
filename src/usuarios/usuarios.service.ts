import { Inject, Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import type { IUsuariosRepository } from './interface/usuarios.interface';
import { USUARIOS_REPOSITORY } from './tokens/usuarios.tokens';

@Injectable()
export class UsuariosService {
  constructor(
    @Inject(USUARIOS_REPOSITORY)
    private readonly usuariosRepository: IUsuariosRepository,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    const user = await this.usuariosRepository.create(createUsuarioDto);
    return user;
  }

  async findAll() {
    return await this.usuariosRepository.findAll();
  }

  async findOne(id: number) {
    return await this.usuariosRepository.findById(id);
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return await this.usuariosRepository.update(id, updateUsuarioDto);
  }

  async remove(id: number) {
    return await this.usuariosRepository.delete(id);
  }
}
