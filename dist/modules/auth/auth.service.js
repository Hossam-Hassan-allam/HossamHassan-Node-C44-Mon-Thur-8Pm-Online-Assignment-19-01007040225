"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const user_repo_1 = require("../../models/user/user.repo");
const token_1 = require("../../utils/token");
const email_1 = require("../../utils/email");
let AuthService = class AuthService {
    UserRepository;
    constructor(UserRepository) {
        this.UserRepository = UserRepository;
    }
    async signupas(signupDto) {
        const user = await this.UserRepository.findByEmail(signupDto.email);
        if (user) {
            throw new common_1.BadRequestException('User already exists');
        }
        const newuser = await this.UserRepository.create(signupDto);
        const token = (0, token_1.generateToken)(newuser);
        (0, email_1.sendEmail)(newuser.email, "Verify your email", `<H1>Verify your email</H1>
      <a href='http://localhost:3000/verify/token=${token}'>Verify</a>`);
        return { message: 'click on the link to verify your email' };
    }
    async verify(token) {
        const decoded = await (0, token_1.verifyToken)(token);
        if (!decoded) {
            throw new common_1.BadRequestException('Invalid token');
        }
        const { email, id } = decoded;
        const user = await this.UserRepository.findByEmail(email);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        const updateduser = await this.UserRepository.updateById(id, { isVerified: true });
        return { message: 'User verified successfully', updateduser };
    }
    async login(loginDto) {
        const user = await this.UserRepository.findByEmail(loginDto.email);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (user.password !== loginDto.password) {
            throw new common_1.BadRequestException('Invalid password');
        }
        if (!user.isVerified) {
            throw new common_1.BadRequestException('User is not verified');
        }
        const token = (0, token_1.generateToken)(user);
        return { message: 'User logged in successfully', token };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repo_1.UserRepository])
], AuthService);
//# sourceMappingURL=auth.service.js.map