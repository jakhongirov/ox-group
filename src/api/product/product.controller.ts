import {
  Controller,
  Get,
  Query,
  UseGuards,
  Req,
  BadRequestException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { ProductService } from './product.service';
import { ProductQueryDto } from './dto/product.dto';
import { JwtGuard } from 'src/config/guards/jwt/jwt.guard';
import { RolesGuard } from 'src/config/guards/roles/roles.guard';
import { ManagerOnly } from 'src/common/roles/roles.decorator';

@ApiTags('Products')
@ApiBearerAuth()
@UseGuards(JwtGuard, RolesGuard)
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  @ManagerOnly()
  @ApiOperation({ summary: 'Getting OX System products (Manager only)' })
  @ApiResponse({
    status: 200,
    description: 'Products received successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Size is more than 20',
  })
  async getProducts(@Query() query: ProductQueryDto, @Req() req: any) {
    
    if (query.size > 20) {
      throw new BadRequestException("Size cannot be larger than 20");
    }

    return await this.productService.getProducts(
      req.user.sub,
      query.page,
      query.size,
    );
  }
}
