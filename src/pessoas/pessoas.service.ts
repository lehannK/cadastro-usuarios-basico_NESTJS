import { Inject, Injectable } from '@nestjs/common';
import { CreatePessoaDto } from './dto/create-pessoa.dto';
import { UpdatePessoaDto } from './dto/update-pessoa.dto';
import type { IPessoasRepository } from './interface/pessoas.interface';
import { PESSOAS_REPOSITORY } from './tokens/pessoas.tokens';

@Injectable()
export class PessoasService {
  constructor(
    @Inject(PESSOAS_REPOSITORY)
    private readonly pessoasRepo: IPessoasRepository,
  ) {}

  async create(createPessoaDto: CreatePessoaDto) {
    return this.pessoasRepo.create(createPessoaDto);
  }

  async findAll() {
    return this.pessoasRepo.findAll();
  }

  async findOne(id: number) {
    return this.pessoasRepo.findById(id);
  }

  async update(id: number, updatePessoaDto: UpdatePessoaDto) {
    return this.pessoasRepo.update(id, updatePessoaDto);
  }

  async remove(id: number) {
    return this.pessoasRepo.delete(id);
  }
}
