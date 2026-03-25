import { Test, TestingModule } from '@nestjs/testing';
import { Tinhnang2Controller } from './tinhnang2.controller';
import { Tinhnang2Service } from './tinhnang2.service';

describe('Tinhnang2Controller', () => {
  let controller: Tinhnang2Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Tinhnang2Controller],
      providers: [Tinhnang2Service],
    }).compile();

    controller = module.get<Tinhnang2Controller>(Tinhnang2Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
