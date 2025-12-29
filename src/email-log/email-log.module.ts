import { Module } from '@nestjs/common';
import { EmailLogController } from './email-log.controller';
import { EmailLogService } from './email-log.service';

@Module({
  controllers: [EmailLogController],
  providers: [EmailLogService],
})
export class EmailLogModule {}
