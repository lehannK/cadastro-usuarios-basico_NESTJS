import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { USUARIOS_REPOSITORY } from './tokens/usuarios.tokens';
import { UsuarioValidacaoService } from './application/usuario-validacao.service';
import { PESSOAS_REPOSITORY } from 'src/pessoas/tokens/pessoas.tokens';
import { PessoasRepository } from 'src/pessoas/repository/pessoas.repository';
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
})
export class UsuariosModule {}
