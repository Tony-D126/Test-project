import { Test, TestingModule } from '@nestjs/testing';
import { Tinhnang2Service } from './tinhnang2.service';

describe('Tinhnang2Service', () => {
  let service: Tinhnang2Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Tinhnang2Service],
    }).compile();

    service = module.get<Tinhnang2Service>(Tinhnang2Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
