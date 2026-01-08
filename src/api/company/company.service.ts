import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OxService } from '../ox/ox.service';

@Injectable()
export class CompanyService {
  constructor(
    private prisma: PrismaService,
    private ox: OxService,
  ) {}

  async registerCompany(subdomain: string, token: string, userId: number) {
    try {
      await this.ox.request(subdomain, token, 'profile');
    } catch {
      throw new UnauthorizedException('OX Token or Subdomain is invalid');
    }

    const existing = await this.prisma.company.findUnique({
      where: { subdomain },
    });

    if (!existing) {
      const company = await this.prisma.company.create({
        data: { subdomain, token, ownerId: userId },
      });
      await this.prisma.user.update({
        where: { id: userId },
        data: { role: 'admin', companyId: company.id },
      });
      return company;
    }

    await this.prisma.user.update({
      where: { id: userId },
      data: { role: 'manager', companyId: existing.id },
    });

    return { message: 'Added as Manager' };
  }

  async deleteCompany(companyId: number, userId: number) {
    const company = await this.prisma.company.findUnique({
      where: { id: companyId },
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    if (company.ownerId !== userId) {
      throw new ForbiddenException('You can not delete the company');
    }

    await this.prisma.user.updateMany({
      where: { companyId: companyId },
      data: { companyId: null, role: 'manager' },
    });

    await this.prisma.company.delete({
      where: { id: companyId },
    });

    return {
      message:
        'The company and its associated contacts have been successfully deleted.',
    };
  }
}
