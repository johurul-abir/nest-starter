import { PrismaService } from '../prisma/prisma.service';
import { UserDto } from './user.dto';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createUser(userDto: UserDto): Promise<{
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
    }>;
    getAllUsers(): Promise<{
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
    }[]>;
    getUserById(id: string): Promise<{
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
    } | null>;
    updateUser(id: string, userDto: UserDto): Promise<{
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
    }>;
    deleteUser(id: string): Promise<{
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
    }>;
}
