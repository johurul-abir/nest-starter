import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CreateSmtpConfigDto } from './dto/stmp-config.dto';
import { SmtpConfigService } from './smtp-config.service';

@Controller('smtp-config')
export class SmtpConfigController {
  constructor(private readonly smtpConfigService: SmtpConfigService) {}

  // get all smtp config
  @Get()
  async getAllSmtpConfig() {
    const smtpConfig = await this.smtpConfigService.getAllSmtpConfig();

    return {
      message: 'Smtp config fetched successfully',
      status: true,
      data: smtpConfig,
    };
  }

  //create SmtpConfigController
  @Post()
  async createSmtpConfig(@Body() createSmtpConfigDto: CreateSmtpConfigDto) {
    const smtpConfig =
      await this.smtpConfigService.createSmtpConfig(createSmtpConfigDto);

    return {
      message: 'Smtp config created successfully',
      status: true,
      data: smtpConfig,
    };
  }

  @Get(':id')
  async getSmtpConfigById(@Param('id') id: string) {
    const smtpConfig = await this.smtpConfigService.getSmtpConfigById(id);

    return {
      message: 'Smtp config fetched successfully',
      status: true,
      data: smtpConfig,
    };
  }

  //delete smtp config
  @Delete(':id')
  async deleteSmtpConfig(@Param('id') id: string) {
    const smtpConfig = await this.smtpConfigService.deleteSmtpConfig(id);

    return {
      message: 'Smtp config deleted successfully',
      status: true,
      data: smtpConfig,
    };
  }
}
