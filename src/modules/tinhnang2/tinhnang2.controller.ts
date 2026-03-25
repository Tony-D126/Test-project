import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { Tinhnang2Service } from './tinhnang2.service';
import { CreateTinhnang2Dto } from './dto/create-tinhnang2.dto';
import { UpdateTinhnang2Dto } from './dto/update-tinhnang2.dto';

@Controller('tinhnang2')
export class Tinhnang2Controller {
  constructor(private readonly tinhnang2Service: Tinhnang2Service) {}

  @Post()
  create(@Body() createTinhnang2Dto: CreateTinhnang2Dto) {
    return this.tinhnang2Service.create(createTinhnang2Dto);
  }

  @Get()
  findAll() {
    return this.tinhnang2Service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tinhnang2Service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTinhnang2Dto: UpdateTinhnang2Dto) {
    return this.tinhnang2Service.update(+id, updateTinhnang2Dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tinhnang2Service.remove(+id);
  }
}
