import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { USUARIOS_REPOSITORY } from './tokens/usuarios.tokens';
import UsuariosRepository from './repository/usuarios.repository';

@Module({
  controllers: [UsuariosController],
  providers: [
    UsuariosService,
    {
      provide: USUARIOS_REPOSITORY,
      useClass: UsuariosRepository,
    },
  ],
})
export class UsuariosModule {}
