import { Inject, Injectable } from '@nestjs/common';
import { CreatePessoaDto } from './dto/create-pessoa.dto';
import { UpdatePessoaDto } from './dto/update-pessoa.dto';
import type { IPessoasRepository } from './interface/pessoas.interface';
import { PESSOAS_REPOSITORY } from './tokens/pessoas.tokens';

@Injectable()
export class PessoasService {
  constructor(
    @Inject(PESSOAS_REPOSITORY)
    private readonly pessoasRepository: IPessoasRepository,
  ) {}

  async create(createPessoaDto: CreatePessoaDto) {
    return this.pessoasRepository.create(createPessoaDto);
  }

  async findAll() {
    return this.pessoasRepository.findAll();
  }

  async findOne(id: number) {
    return this.pessoasRepository.findById(id);
  }

  async update(id: number, updatePessoaDto: UpdatePessoaDto) {
    return this.pessoasRepository.update(id, updatePessoaDto);
  }

  async remove(id: number) {
    return this.pessoasRepository.delete(id);
  }
}
