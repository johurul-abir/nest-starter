import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { UserDto } from './user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // CREATE USER
  @Post()
  async createUser(@Body() userDto: UserDto) {
    const user = await this.usersService.createUser(userDto);

    return {
      message: 'User created successfully',
      status: true,
      data: user,
    };
  }

  // GET ALL USERS
  @Get()
  async getAllUsers() {
    const users = await this.usersService.getAllUsers();

    return {
      message: 'Users fetched successfully',
      status: true,
      data: users,
    };
  }

  // GET USER BY ID
  @Get(':id')
  async getUserById(@Param('id') id: string) {
    const user = await this.usersService.getUserById(id);

    return {
      message: 'User fetched successfully',
      status: true,
      data: user,
    };
  }

  // UPDATE USER BY ID

  @Patch(':id')
  async updateUser(@Param('id') id: string, @Body() userDto: UserDto) {
    const user = await this.usersService.updateUser(id, userDto);

    return {
      message: 'User updated successfully',
      status: true,
      data: user,
    };
  }

  // DELETE USER BY ID
  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    const user = await this.usersService.deleteUser(id);

    return {
      message: 'User deleted successfully',
      status: true,
      data: user,
    };
  }
}
