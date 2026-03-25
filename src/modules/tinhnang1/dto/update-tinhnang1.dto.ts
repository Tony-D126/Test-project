import { PartialType } from '@nestjs/mapped-types';
import { CreateTinhnang1Dto } from './create-tinhnang1.dto';

export class UpdateTinhnang1Dto extends PartialType(CreateTinhnang1Dto) {}
