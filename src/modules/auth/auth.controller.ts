import { Controller, Get, Post, Body, Patch, Param, Delete, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { signupDto,loginDto,forgotPasswordDto,resetPasswordDto } from './dto/create-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
@Post('signup')
async create(@Body() createAuthDto: signupDto) {
  const user=await this.authService.signupas(createAuthDto)
  return user
}
@Post('login')
async login(@Body() loginDto: loginDto) {
  const user=await this.authService.login(loginDto)
  return user
}
@Get('verify/:token')
async verify(@Param('token') token:string) {
  const user=await this.authService.verify(token)
  return user
}
@Post('forgot-password')
async forgotPassword(@Body() forgotPasswordDto: forgotPasswordDto) {
  const user=await this.authService.forgotPassword(forgotPasswordDto.email)
  return user
}
@Post('reset-password')
async resetPassword(@Body() resetPasswordDto: resetPasswordDto) {
  const user=await this.authService.resetPassword(resetPasswordDto.email,resetPasswordDto.otp,resetPasswordDto.password)
  return user
}
}