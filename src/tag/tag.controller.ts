import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateTagDto } from './dto/tag.dto';
import { TagService } from './tag.service';

@Controller('tag')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  // get all tags
  @Get()
  getAllTags() {
    const tags = this.tagService.getAllTags();
    return {
      status: true,
      message: 'Tags fetched successfully',
      tags,
    };
  }

  // create tag
  @Post()
  async createTag(@Body() createTagDto: CreateTagDto) {
    const tag = await this.tagService.createTag(createTagDto);

    return {
      status: true,
      message: 'Tag created successfully',
      data: tag,
    };
  }
}
