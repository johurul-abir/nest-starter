import { IsString, IsUUID } from 'class-validator';

export class CreateTagDto {
  @IsString()
  key: string;

  @IsString()
  value: string;

  @IsUUID()
  userId: string;
}
