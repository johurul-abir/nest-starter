import { CampaignService } from './campaign.service';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';
export declare class CampaignController {
    private readonly campaignService;
    constructor(campaignService: CampaignService);
    create(dto: CreateCampaignDto): Promise<{
        status: boolean;
        message: string;
        data: {
            data: {
                id: string;
                name: string | null;
                userId: string;
            };
        };
    }>;
    getAll(userId: string): Promise<{
        status: boolean;
        message: string;
        data: {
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
        };
    }>;
    getOne(id: string): Promise<{
        status: boolean;
        message: string;
        data: {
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
        };
    }>;
    update(id: string, dto: UpdateCampaignDto): Promise<{
        status: boolean;
        message: string;
        data: {
            data: {
                id: string;
                name: string | null;
                userId: string;
            };
        };
    }>;
    delete(id: string): Promise<{
        status: boolean;
        message: string;
        data: {
            data: {
                id: string;
                name: string | null;
                userId: string;
            };
        };
    }>;
}
