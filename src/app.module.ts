import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './infra/database/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { PessoasModule } from './modules/pessoas/pessoas.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';

@Module({
  imports: [PessoasModule, PrismaModule, UsuariosModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
