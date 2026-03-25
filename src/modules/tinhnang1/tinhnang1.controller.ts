import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { Tinhnang1Service } from './tinhnang1.service';
import { CreateTinhnang1Dto } from './dto/create-tinhnang1.dto';
import { UpdateTinhnang1Dto } from './dto/update-tinhnang1.dto';

@Controller('tinhnang1')
export class Tinhnang1Controller {
  constructor(private readonly tinhnang1Service: Tinhnang1Service) {}

  @Post()
  create(@Body() createTinhnang1Dto: CreateTinhnang1Dto) {
    return this.tinhnang1Service.create(createTinhnang1Dto);
  }

  @Get()
  findAll() {
    return this.tinhnang1Service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tinhnang1Service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTinhnang1Dto: UpdateTinhnang1Dto) {
    return this.tinhnang1Service.update(+id, updateTinhnang1Dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tinhnang1Service.remove(+id);
  }
}
