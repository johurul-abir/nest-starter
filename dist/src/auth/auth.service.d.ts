import { PrismaService } from 'src/prisma/prisma.service';
import { AuthDto, ResetPasswordDto } from './dto/auth.dto';
export declare class AuthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    logIn(dto: AuthDto): Promise<{
        user: {
            id: string;
            email: string | null;
        };
        accessToken: any;
        message: string;
    }>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{
        message: string;
    }>;
}
