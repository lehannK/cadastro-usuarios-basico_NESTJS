import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { USUARIOS_REPOSITORY } from './tokens/usuarios.tokens';
import { UsuarioValidacaoService } from './application/usuario-validacao.service';
import { PessoasRepository } from '../pessoas/repository/pessoas.repository';
import { PESSOAS_REPOSITORY } from '../pessoas/tokens/pessoas.tokens';
import UsuariosRepository from './repository/usuarios.repository';

@Module({
  controllers: [UsuariosController],
  providers: [
    UsuariosService,
    UsuarioValidacaoService,
    {
      provide: USUARIOS_REPOSITORY,
      useClass: UsuariosRepository,
    },
    {
      provide: PESSOAS_REPOSITORY,
      useClass: PessoasRepository,
    },
  ],
  exports: [
    UsuariosService,
    UsuarioValidacaoService,
    USUARIOS_REPOSITORY,
    PESSOAS_REPOSITORY,
  ],
})
export class UsuariosModule {}
