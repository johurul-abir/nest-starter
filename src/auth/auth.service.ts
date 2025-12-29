import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthDto, ResetPasswordDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async logIn(dto: AuthDto) {
    const { email, password } = dto;

    const loginUser = await this.prisma.user.findUnique({
      where: { email: email },
    });

    if (!loginUser) {
      throw new BadRequestException('Wrong email!!');
    }

    const isPasswordValid = await bcrypt.compare(password, loginUser.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Wrong password!!'); // ✅
    }

    const accessToken = jwt.sign(
      { id: loginUser.id, email: loginUser.email },
      process.env.USER_LOGIN_SECRET,
      { expiresIn: '7d' },
    );

    return {
      user: {
        id: loginUser.id,
        email: loginUser.email,
      },
      accessToken,
      message: 'Login successful',
    };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const { email, newPassword } = resetPasswordDto;

    // 1. Find user
    const user = await this.prisma.user.findUnique({ where: { email } });

    // 2. Check if user exists
    if (!user) {
      throw new BadRequestException('Wrong email!!');
    }

    // 3. Hash and Update by ID
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await this.prisma.user.update({
      where: { id: user.id }, // Using ID is faster than Email
      data: { password: hashedPassword },
    });

    return { message: 'Password reset successful' };
  }
}
