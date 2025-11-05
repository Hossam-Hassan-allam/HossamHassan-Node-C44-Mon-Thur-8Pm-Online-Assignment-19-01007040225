import { AuthService } from './auth.service';
import { signupDto, loginDto } from './dto/create-auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    create(createAuthDto: signupDto): Promise<{
        message: string;
    }>;
    login(loginDto: loginDto): Promise<{
        message: string;
        token: any;
    }>;
    verify(token: string): Promise<{
        message: string;
        updateduser: import("../../models/user/user.schama").user | null;
    }>;
}
