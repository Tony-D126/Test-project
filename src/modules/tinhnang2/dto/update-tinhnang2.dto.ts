import { PartialType } from '@nestjs/mapped-types';
import { CreateTinhnang2Dto } from './create-tinhnang2.dto';

export class UpdateTinhnang2Dto extends PartialType(CreateTinhnang2Dto) {}
