import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';

@Injectable()
export class CampaignService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCampaignDto: CreateCampaignDto) {
    const { name, userId } = createCampaignDto;
    try {
      const created = await this.prisma.campaign.create({
        data: { name, userId },
      });
      return { data: created };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        // Updated error message to reflect 'Campaign'
        throw new BadRequestException(
          'Campaign name already exists for this user',
        );
      }
      throw error;
    }
  }

  async findAll(userId: string) {
    const campaigns = await this.prisma.campaign.findMany({
      where: { userId },
      include: { logs: true },
    });
    return { data: campaigns };
  }

  async findOne(id: string) {
    const campaign = await this.prisma.campaign.findUnique({
      where: { id },
      include: { logs: true },
    });
    if (!campaign)
      throw new NotFoundException(`Campaign with ID ${id} not found`);
    return { data: campaign };
  }

  async update(id: string, dto: UpdateCampaignDto) {
    try {
      const updated = await this.prisma.campaign.update({
        where: { id },
        data: dto,
      });
      return { data: updated };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Record to update not found.`);
      }
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const deleted = await this.prisma.campaign.delete({ where: { id } });
      return { data: deleted };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Record to delete not found.`);
      }
      throw error;
    }
  }
}
