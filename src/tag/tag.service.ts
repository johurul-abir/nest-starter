import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTagDto } from './dto/tag.dto';

@Injectable()
export class TagService {
  constructor(private readonly prisma: PrismaService) {}

  // get all tags
  async getAllTags() {
    try {
      const tags = await this.prisma.tag.findMany();
      return tags;
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Failed to get tags');
    }
  }

  // create tag
  async createTag(createTagDto: CreateTagDto) {
    try {
      const tag = await this.prisma.tag.create({
        data: createTagDto,
      });
      return tag;
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Failed to create tag');
    }
  }
}
