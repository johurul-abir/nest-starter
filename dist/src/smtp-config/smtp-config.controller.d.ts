import { CreateSmtpConfigDto } from './dto/stmp-config.dto';
import { SmtpConfigService } from './smtp-config.service';
export declare class SmtpConfigController {
    private readonly smtpConfigService;
    constructor(smtpConfigService: SmtpConfigService);
    getAllSmtpConfig(): Promise<{
        message: string;
        status: boolean;
        data: {
            password: string;
            id: string;
            userId: string;
            provider: string;
            host: string;
            port: number;
            username: string;
        }[];
    }>;
    createSmtpConfig(createSmtpConfigDto: CreateSmtpConfigDto): Promise<{
        message: string;
        status: boolean;
        data: {
            password: string;
            id: string;
            userId: string;
            provider: string;
            host: string;
            port: number;
            username: string;
        };
    }>;
    getSmtpConfigById(id: string): Promise<{
        message: string;
        status: boolean;
        data: ({
            user: {
                email: string | null;
                password: string;
                id: string;
                phone: string | null;
                name: string;
                role: import("@prisma/client").$Enums.Role;
                refreshToken: string | null;
                accessToken: string | null;
                otp: string | null;
                isVerified: boolean;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            password: string;
            id: string;
            userId: string;
            provider: string;
            host: string;
            port: number;
            username: string;
        }) | null;
    }>;
    deleteSmtpConfig(id: string): Promise<{
        message: string;
        status: boolean;
        data: {
            password: string;
            id: string;
            userId: string;
            provider: string;
            host: string;
            port: number;
            username: string;
        };
    }>;
}
