import { IsInt, IsNotEmpty, IsString, IsUUID, Min, Max } from 'class-validator';

export class CreateSmtpConfigDto {
  @IsString()
  @IsNotEmpty()
  provider: string; // Gmail, Outlook, Custom SMTP

  @IsString()
  @IsNotEmpty()
  host: string;

  @IsInt()
  @Min(1)
  @Max(65535)
  port: number;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string; // encrypt before saving

  @IsUUID()
  userId: string;
}
