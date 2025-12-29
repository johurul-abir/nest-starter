import { NestMiddleware } from '@nestjs/common';
import { NextFunction, Response } from 'express';
import { PrismaService } from '../../prisma/prisma.service';
export declare class AuthMiddleware implements NestMiddleware {
    private prisma;
    constructor(prisma: PrismaService);
    use(req: any, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
}
