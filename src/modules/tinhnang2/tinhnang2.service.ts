import { Injectable } from '@nestjs/common';
import { CreateTinhnang2Dto } from './dto/create-tinhnang2.dto';
import { UpdateTinhnang2Dto } from './dto/update-tinhnang2.dto';

@Injectable()
export class Tinhnang2Service {
  create(createTinhnang2Dto: CreateTinhnang2Dto) {
    return 'This action adds a new tinhnang2';
  }

  findAll() {
    return `This action returns all tinhnang2`;
  }

  findOne(id: number) {
    return `This action returns a #${id} tinhnang2`;
  }

  update(id: number, updateTinhnang2Dto: UpdateTinhnang2Dto) {
    return `This action updates a #${id} tinhnang2`;
  }

  remove(id: number) {
    return `This action removes a #${id} tinhnang2`;
  }
}
