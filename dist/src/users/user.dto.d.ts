export declare class UserDto {
    name: string;
    email?: string;
    phone?: string;
    password: string;
    role?: 'USER' | 'ADMIN' | 'SUPER_ADMIN';
    otp?: string;
}
