import { CreateEmailLogDto } from './dto/create-email-log.dto';
import { EmailLogService } from './email-log.service';
export declare class EmailLogController {
    private readonly emailLogService;
    constructor(emailLogService: EmailLogService);
    create(dto: CreateEmailLogDto): Promise<{
        message: string;
        status: boolean;
        data: {
            id: string;
            recipient: string;
            subject: string;
            status: string;
            errorMessage: string | null;
            campaignId: string;
            sentAt: Date;
        };
    }>;
    getByCampaign(campaignId: string): Promise<{
        message: string;
        status: boolean;
        data: {
            id: string;
            recipient: string;
            subject: string;
            status: string;
            errorMessage: string | null;
            campaignId: string;
            sentAt: Date;
        }[];
    }>;
    updateStatus(id: string, body: {
        status: string;
        errorMessage?: string;
    }): Promise<{
        message: string;
        status: boolean;
        data: {
            id: string;
            recipient: string;
            subject: string;
            status: string;
            errorMessage: string | null;
            campaignId: string;
            sentAt: Date;
        };
    }>;
    delete(id: string): Promise<{
        message: string;
        status: boolean;
        data: {
            id: string;
            recipient: string;
            subject: string;
            status: string;
            errorMessage: string | null;
            campaignId: string;
            sentAt: Date;
        };
    }>;
}
