import { UserDto } from './user.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    createUser(userDto: UserDto): Promise<{
        message: string;
        status: boolean;
        data: {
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
    }>;
    getAllUsers(): Promise<{
        message: string;
        status: boolean;
        data: {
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
        }[];
    }>;
    getUserById(id: string): Promise<{
        message: string;
        status: boolean;
        data: {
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
        } | null;
    }>;
    updateUser(id: string, userDto: UserDto): Promise<{
        message: string;
        status: boolean;
        data: {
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
    }>;
    deleteUser(id: string): Promise<{
        message: string;
        status: boolean;
        data: {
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
    }>;
}
