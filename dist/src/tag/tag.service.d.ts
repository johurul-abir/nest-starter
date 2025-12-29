import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTagDto } from './dto/tag.dto';
export declare class TagService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getAllTags(): Promise<{
        id: string;
        userId: string;
        key: string;
        value: string;
    }[]>;
    createTag(createTagDto: CreateTagDto): Promise<{
        id: string;
        userId: string;
        key: string;
        value: string;
    }>;
}
