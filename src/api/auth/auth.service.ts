import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(email: string) {
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP

    await this.prisma.user.upsert({
      where: { email },
      update: { otp },
      create: {
        email,
        otp,
        role: 'manager',
      },
    });

    return { message: 'OTP sent', otp };
  }

  async verifyOtp(email: string, opt: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.otp !== opt) {
      throw new UnauthorizedException('The OTP was entered incorrectly');
    }

    await this.prisma.user.update({
      where: { email },
      data: { otp: null },
    });

    const payload = { sub: user.id, email: user.email, role: user.role };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
