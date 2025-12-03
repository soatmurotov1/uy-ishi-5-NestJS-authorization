import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Register } from './dto/register.dto';
import { Login } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: Register) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: Login) {
    return this.authService.login(dto);
  }
}
