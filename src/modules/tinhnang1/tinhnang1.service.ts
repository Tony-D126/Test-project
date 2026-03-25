import { Injectable } from '@nestjs/common';
import { CreateTinhnang1Dto } from './dto/create-tinhnang1.dto';
import { UpdateTinhnang1Dto } from './dto/update-tinhnang1.dto';

@Injectable()
export class Tinhnang1Service {
  create(createTinhnang1Dto: CreateTinhnang1Dto) {
    return 'This action adds a new tinhnang1';
  }

  findAll() {
    return `This action returns all tinhnang1`;
  }

  findOne(id: number) {
    return `This action returns a #${id} tinhnang1`;
  }

  update(id: number, updateTinhnang1Dto: UpdateTinhnang1Dto) {
    return `This action updates a #${id} tinhnang1`;
  }

  remove(id: number) {
    return `This action removes a #${id} tinhnang1`;
  }
}
