import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CampaignService } from './campaign.service';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';

@Controller('campaigns')
export class CampaignController {
  constructor(private readonly campaignService: CampaignService) {}

  @Post()
  async create(@Body() dto: CreateCampaignDto) {
    return {
      status: true,
      message: 'Campaign created',
      data: await this.campaignService.create(dto),
    };
  }

  @Get('user/:userId')
  async getAll(@Param('userId') userId: string) {
    const user = await this.campaignService.findAll(userId);
    return {
      status: true,
      message: 'Campaign fetched',
      data: user,
    };
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    const campaign = await this.campaignService.findOne(id);

    return {
      status: true,
      message: 'Campaign fetched',
      data: campaign,
    };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateCampaignDto) {
    const update = await this.campaignService.update(id, dto);
    return {
      status: true,
      message: 'Campaign updated',
      data: update,
    };
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    const deleted = await this.campaignService.delete(id);

    return {
      status: true,
      message: 'Campaign deleted',
      data: deleted,
    };
  }
}
