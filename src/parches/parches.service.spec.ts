import { Test, TestingModule } from '@nestjs/testing';
import { ParchesService } from './parches.service';

describe('ParchesService', () => {
  let service: ParchesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ParchesService],
    }).compile();

    service = module.get<ParchesService>(ParchesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
