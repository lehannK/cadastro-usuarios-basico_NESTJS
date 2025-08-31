import { Test, TestingModule } from '@nestjs/testing';
import { PessoasService } from './pessoas.service';
import { PessoasModule } from './pessoas.module';

describe('PessoasService', () => {
  let service: PessoasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [PessoasModule],
    }).compile();

    service = module.get<PessoasService>(PessoasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
