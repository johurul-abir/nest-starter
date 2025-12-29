import { PrismaService } from '../prisma/prisma.service';
import { CreateSmtpConfigDto } from './dto/stmp-config.dto';
export declare class SmtpConfigService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getAllSmtpConfig(): Promise<{
        password: string;
        id: string;
        userId: string;
        provider: string;
        host: string;
        port: number;
        username: string;
    }[]>;
    createSmtpConfig(createSmtpConfigDto: CreateSmtpConfigDto): Promise<{
        password: string;
        id: string;
        userId: string;
        provider: string;
        host: string;
        port: number;
        username: string;
    }>;
    getSmtpConfigById(id: string): Promise<({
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
    }) | null>;
    deleteSmtpConfig(id: string): Promise<{
        password: string;
        id: string;
        userId: string;
        provider: string;
        host: string;
        port: number;
        username: string;
    }>;
}
