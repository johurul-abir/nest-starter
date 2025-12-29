import { AuthService } from './auth.service';
import { AuthDto, ResetPasswordDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    logIn(authDto: AuthDto): Promise<{
        status: boolean;
        message: string;
        data: {
            user: {
                id: string;
                email: string | null;
            };
            accessToken: any;
            message: string;
        };
    }>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{
        success: boolean;
        message: string;
    }>;
}
