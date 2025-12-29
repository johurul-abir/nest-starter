import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';
export declare class CampaignService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createCampaignDto: CreateCampaignDto): Promise<{
        data: {
            id: string;
            name: string | null;
            userId: string;
        };
    }>;
    findAll(userId: string): Promise<{
        data: ({
            logs: {
                id: string;
                recipient: string;
                subject: string;
                status: string;
                errorMessage: string | null;
                campaignId: string;
                sentAt: Date;
            }[];
        } & {
            id: string;
            name: string | null;
            userId: string;
        })[];
    }>;
    findOne(id: string): Promise<{
        data: {
            logs: {
                id: string;
                recipient: string;
                subject: string;
                status: string;
                errorMessage: string | null;
                campaignId: string;
                sentAt: Date;
            }[];
        } & {
            id: string;
            name: string | null;
            userId: string;
        };
    }>;
    update(id: string, dto: UpdateCampaignDto): Promise<{
        data: {
            id: string;
            name: string | null;
            userId: string;
        };
    }>;
    delete(id: string): Promise<{
        data: {
            id: string;
            name: string | null;
            userId: string;
        };
    }>;
}
