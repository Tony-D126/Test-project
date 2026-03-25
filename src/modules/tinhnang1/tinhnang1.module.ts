import { Module } from '@nestjs/common';
import { Tinhnang1Service } from './tinhnang1.service';
import { Tinhnang1Controller } from './tinhnang1.controller';

@Module({
  controllers: [Tinhnang1Controller],
  providers: [Tinhnang1Service],
})
export class Tinhnang1Module {}
