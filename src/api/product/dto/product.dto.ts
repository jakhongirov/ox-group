import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

export class ProductQueryDto {
  @ApiProperty({ example: 1, required: false })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiProperty({ example: 10, required: false })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(20, { message: 'Size cannot be larger than 20' })
  size: number = 10;
}
