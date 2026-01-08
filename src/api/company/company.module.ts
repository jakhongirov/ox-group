import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';
import { PrismaService } from '../prisma/prisma.service';
import { OxService } from '../ox/ox.service';

@Module({
  imports: [HttpModule],
  controllers: [CompanyController],
  providers: [CompanyService, PrismaService, OxService],
  exports: [CompanyService],
})
export class CompanyModule {}
