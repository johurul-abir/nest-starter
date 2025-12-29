import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { UserDto } from './user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  //register user
  async createUser(userDto: UserDto) {
    const { name, email, phone, password, role, otp } = userDto;

    if (!name) {
      throw new BadRequestException('Name is required');
    }

    if (!password) {
      throw new BadRequestException('Password is required');
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
      return await this.prisma.user.create({
        data: {
          name,
          email,
          phone,
          password: hashedPassword,
          role: role ?? 'USER',
          otp,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new BadRequestException('User already exists');
      }
      throw error; // rethrow other unexpected errors
    }
  }

  //get all user
  async getAllUsers() {
    return await this.prisma.user.findMany();
  }

  //get user by id
  async getUserById(id: string) {
    return await this.prisma.user.findUnique({ where: { id } });
  }

  //update UserDelegate
  async updateUser(id: string, userDto: UserDto) {
    try {
      return await this.prisma.user.update({
        where: { id },
        data: userDto,
      });
    } catch (error) {
      // Prisma throws P2025 if record not found
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
      console.error(error);
      throw new BadRequestException('Failed to update user');
    }
  }

  //delete user
  async deleteUser(id: string) {
    try {
      return await this.prisma.user.delete({ where: { id } });
    } catch (error) {
      // Prisma throws P2025 if record not found
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
      console.error(error);
      throw new BadRequestException('Failed to delete user');
    }
  }
}
