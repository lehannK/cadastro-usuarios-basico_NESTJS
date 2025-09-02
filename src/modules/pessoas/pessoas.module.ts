import { Module } from '@nestjs/common';
import { PessoasService } from './pessoas.service';
import { PessoasController } from './pessoas.controller';
import { PessoasRepository } from './repository/pessoas.repository';
import { PESSOAS_REPOSITORY } from './tokens/pessoas.tokens';

@Module({
  controllers: [PessoasController],
  providers: [
    PessoasService,
    {
      provide: PESSOAS_REPOSITORY,
      useClass: PessoasRepository,
    },
  ],
  exports: [PESSOAS_REPOSITORY],
})
export class PessoasModule {}
