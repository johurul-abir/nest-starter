import { PrismaService } from 'src/prisma/prisma.service';
import { CreateEmailLogDto } from './dto/create-email-log.dto';
export declare class EmailLogService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createEmailLogDto: CreateEmailLogDto): import("@prisma/client").Prisma.Prisma__EmailLogClient<{
        id: string;
        recipient: string;
        subject: string;
        status: string;
        errorMessage: string | null;
        campaignId: string;
        sentAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findByCampaign(campaignId: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        recipient: string;
        subject: string;
        status: string;
        errorMessage: string | null;
        campaignId: string;
        sentAt: Date;
    }[]>;
    updateStatus(id: string, status: string, errorMessage?: string): import("@prisma/client").Prisma.Prisma__EmailLogClient<{
        id: string;
        recipient: string;
        subject: string;
        status: string;
        errorMessage: string | null;
        campaignId: string;
        sentAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    delete(id: string): import("@prisma/client").Prisma.Prisma__EmailLogClient<{
        id: string;
        recipient: string;
        subject: string;
        status: string;
        errorMessage: string | null;
        campaignId: string;
        sentAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
