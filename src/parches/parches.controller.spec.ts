import { Test, TestingModule } from '@nestjs/testing';
import { ParchesController } from './parches.controller';

describe('ParchesController', () => {
  let controller: ParchesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ParchesController],
    }).compile();

    controller = module.get<ParchesController>(ParchesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
