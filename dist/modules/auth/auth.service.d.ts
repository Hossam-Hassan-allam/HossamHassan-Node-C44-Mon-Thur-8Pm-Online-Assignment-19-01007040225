import { signupDto, loginDto } from './dto/create-auth.dto';
import { UserRepository } from '../../models/user/user.repo';
export declare class AuthService {
    private readonly UserRepository;
    constructor(UserRepository: UserRepository);
    signupas(signupDto: signupDto): Promise<{
        message: string;
    }>;
    verify(token: string): Promise<{
        message: string;
        updateduser: import("../../models/user/user.schama").user | null;
    }>;
    login(loginDto: loginDto): Promise<{
        message: string;
        token: any;
    }>;
}
