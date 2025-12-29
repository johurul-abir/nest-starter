import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSmtpConfigDto } from './dto/stmp-config.dto';

@Injectable()
export class SmtpConfigService {
  constructor(private readonly prisma: PrismaService) {}

  //get all smtp config
  async getAllSmtpConfig() {
    try {
      // Adding the type explicitly helps the linter understand the result
      const smtpConfig = await this.prisma.smtpConfig.findMany();
      return smtpConfig;
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Failed to get smtp config');
    }
  }

  //create SmtpConfigController
  async createSmtpConfig(createSmtpConfigDto: CreateSmtpConfigDto) {
    try {
      return await this.prisma.smtpConfig.create({
        data: createSmtpConfigDto,
      });
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Failed to create smtp config');
    }
  }

  //get smtp config by id
  async getSmtpConfigById(id: string) {
    try {
      return await this.prisma.smtpConfig.findUnique({
        where: { id },
        include: {
          user: true,
        },
      });
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Failed to get smtp config');
    }
  }

  //delete smtp config
  async deleteSmtpConfig(id: string) {
    try {
      return await this.prisma.smtpConfig.delete({ where: { id } });
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Failed to delete smtp config');
    }
  }
}
