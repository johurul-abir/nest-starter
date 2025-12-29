import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateCampaignDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsUUID()
  userId: string;
}
