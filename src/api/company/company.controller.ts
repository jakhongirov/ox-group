import {
  Controller,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { CompanyService } from './company.service';
import { RegisterCompanyDto } from './dto/company.dto';
import { JwtGuard } from 'src/config/guards/jwt/jwt.guard';
import { RolesGuard } from 'src/config/guards/roles/roles.guard';
import { AdminOnly } from 'src/common/roles/roles.decorator';

@ApiTags('Company')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post('register-company')
  @ApiOperation({ summary: 'Add a company to the OX project' })
  @ApiResponse({
    status: 201,
    description:
      'The company has been created and the user has become an Admin.',
  })
  async registerCompany(@Body() dto: RegisterCompanyDto, @Req() req: any) {
    return await this.companyService.registerCompany(
      dto.subdomain,
      dto.token,
      req.user.sub,
    );
  }

  @Delete(':id')
  @AdminOnly()
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Delete Company (Admin Only)' })
  @ApiResponse({
    status: 200,
    description: 'The company was successfully deleted.',
  })
  async delete(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return await this.companyService.deleteCompany(id, req.user.sub);
  }
}
