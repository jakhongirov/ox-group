// src/api/auth/dto/company.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class RegisterCompanyDto {
  @ApiProperty({ example: 'demo', description: 'OX-sys subdomain' })
  @IsString()
  @IsNotEmpty()
  subdomain: string;

  @ApiProperty({ example: 'Bearer xyz...', description: 'OX-sys token' })
  @IsString()
  @IsNotEmpty()
  token: string;
}
