import { Test, TestingModule } from '@nestjs/testing';
import { Tinhnang1Controller } from './tinhnang1.controller';
import { Tinhnang1Service } from './tinhnang1.service';

describe('Tinhnang1Controller', () => {
  let controller: Tinhnang1Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Tinhnang1Controller],
      providers: [Tinhnang1Service],
    }).compile();

    controller = module.get<Tinhnang1Controller>(Tinhnang1Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
