import { Module } from '@nestjs/common';
import { PessoaService } from './pessoa.service';
import { PessoaController } from './pessoa.controller';
import { PessoaRepository } from './repository/pessoa.repository';

@Module({
  imports: [],
  controllers: [PessoaController],
  providers: [PessoaService, PessoaRepository],
  exports: [PessoaService, PessoaRepository],
})
export class PessoaModule {}
