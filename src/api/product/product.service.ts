import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OxService } from '../ox/ox.service';

@Injectable()
export class ProductService {
  constructor(
    private prisma: PrismaService,
    private ox: OxService,
  ) {}

  async getProducts(userId: number, page: number, size: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        company: true,
      },
    });

    if (!user) throw new NotFoundException('User not found');
    if (!user.company)
      throw new BadRequestException('The company is not affiliated.');

    const response = await this.ox.request(
      user.company.subdomain,
      user.company.token,
      'variations',
      {
        page: page,
        size: size,
      },
    );

    return response.data;
  }
}
