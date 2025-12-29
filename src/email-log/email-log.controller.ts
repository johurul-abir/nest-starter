import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateEmailLogDto } from './dto/create-email-log.dto';
import { EmailLogService } from './email-log.service';

@Controller('email-logs')
export class EmailLogController {
  constructor(private readonly emailLogService: EmailLogService) {}

  @Post()
  async create(@Body() dto: CreateEmailLogDto) {
    const created = await this.emailLogService.create(dto);

    return {
      message: 'Email log created successfully',
      status: true,
      data: created,
    };
  }

  @Get('campaign/:campaignId')
  async getByCampaign(@Param('campaignId') campaignId: string) {
    const emailLogs = await this.emailLogService.findByCampaign(campaignId);

    return {
      message: 'Email logs fetched successfully',
      status: true,
      data: emailLogs,
    };
  }

  @Patch(':id')
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { status: string; errorMessage?: string },
  ) {
    const updated = await this.emailLogService.updateStatus(
      id,
      body.status,
      body.errorMessage,
    );

    return {
      message: 'Email log updated successfully',
      status: true,
      data: updated,
    };
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    const deleted = await this.emailLogService.delete(id);

    return {
      message: 'Email log deleted successfully',
      status: true,
      data: deleted,
    };
  }
}
