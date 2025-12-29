import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateEmailLogDto } from './dto/create-email-log.dto';
@Injectable()
export class EmailLogService {
  constructor(private readonly prisma: PrismaService) {}

  create(createEmailLogDto: CreateEmailLogDto) {
    return this.prisma.emailLog.create({ data: createEmailLogDto });
  }

  findByCampaign(campaignId: string) {
    return this.prisma.emailLog.findMany({
      where: { campaignId },
    });
  }

  updateStatus(id: string, status: string, errorMessage?: string) {
    return this.prisma.emailLog.update({
      where: { id },
      data: { status, errorMessage },
    });
  }

  delete(id: string) {
    return this.prisma.emailLog.delete({ where: { id } });
  }
}
