import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateEmailLogDto {
  @IsString()
  recipient: string;

  @IsString()
  subject: string;

  @IsString()
  status: 'PENDING' | 'SENT' | 'FAILED';

  @IsOptional()
  @IsString()
  errorMessage?: string;

  @IsUUID()
  campaignId: string;
}
