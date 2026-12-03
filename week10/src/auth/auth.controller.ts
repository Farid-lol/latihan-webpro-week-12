import { Controller, Post, Body, HttpCode,HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register-auth.dto.js';
import { LoginDto } from './dto/login-auth.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() Dto: RegisterDto) {
    return this.authService.register(Dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() Dto: LoginDto) {
    return this.authService.register(Dto);
  }
}
