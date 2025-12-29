import { CreateTagDto } from './dto/tag.dto';
import { TagService } from './tag.service';
export declare class TagController {
    private readonly tagService;
    constructor(tagService: TagService);
    getAllTags(): {
        status: boolean;
        message: string;
        tags: Promise<{
            id: string;
            userId: string;
            key: string;
            value: string;
        }[]>;
    };
    createTag(createTagDto: CreateTagDto): Promise<{
        status: boolean;
        message: string;
        data: {
            id: string;
            userId: string;
            key: string;
            value: string;
        };
    }>;
}
