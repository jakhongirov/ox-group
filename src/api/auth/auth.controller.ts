import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, VerifyOtpDto } from './dto/auth.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login and send OTP' })
  @ApiResponse({ status: 200, description: 'OTP successfully generated' })
  async login(@Body() loginDto: LoginDto) {
    return await this.authService.login(loginDto.email);
  }

  @Post('verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Confirm OTP and get token' })
  @ApiResponse({ status: 200, description: 'Token successfully returned' })
  @ApiResponse({ status: 401, description: 'OTP error' })
  async verify(@Body() verifyOtpDto: VerifyOtpDto) {
    return await this.authService.verifyOtp(
      verifyOtpDto.email,
      verifyOtpDto.otp,
    );
  }
}
