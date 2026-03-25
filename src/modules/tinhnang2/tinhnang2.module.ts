import { Module } from '@nestjs/common';
import { Tinhnang2Service } from './tinhnang2.service';
import { Tinhnang2Controller } from './tinhnang2.controller';

@Module({
  controllers: [Tinhnang2Controller],
  providers: [Tinhnang2Service],
})
export class Tinhnang2Module {}
