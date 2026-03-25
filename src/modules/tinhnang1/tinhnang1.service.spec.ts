import { Test, TestingModule } from '@nestjs/testing';
import { Tinhnang1Service } from './tinhnang1.service';

describe('Tinhnang1Service', () => {
  let service: Tinhnang1Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Tinhnang1Service],
    }).compile();

    service = module.get<Tinhnang1Service>(Tinhnang1Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
