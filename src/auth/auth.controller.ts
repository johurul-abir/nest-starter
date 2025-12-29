import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto, ResetPasswordDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  //login
  @Post('login')
  async logIn(@Body() authDto: AuthDto) {
    const user = await this.authService.logIn(authDto);

    return {
      status: true,
      message: 'Login successful',
      data: user,
    };
  }

  //reset password
  @Post('reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    try {
      await this.authService.resetPassword(resetPasswordDto);

      return {
        success: true,
        message: 'Password reset successful',
      };
    } catch (error) {
      // It is best practice to handle specific errors (e.g., User Not Found)
      throw new HttpException(
        'Failed to reset password',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
