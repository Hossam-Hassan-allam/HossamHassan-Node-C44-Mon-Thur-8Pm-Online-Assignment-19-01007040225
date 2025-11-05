import { Injectable,NotFoundException,BadRequestException } from '@nestjs/common';
import { signupDto,loginDto } from './dto/create-auth.dto';
import { UserRepository } from '../../models/user/user.repo';
import { generateToken, verifyToken } from 'src/utils/token';
import { sendEmail } from 'src/utils/email';
import { generateOtp } from 'src/utils/otp';


@Injectable()
export class AuthService {
  constructor(private readonly UserRepository:UserRepository) {}
  async signupas(signupDto: signupDto) {
    const user=await this.UserRepository.findByEmail(signupDto.email)
    if(user){
      throw new BadRequestException('User already exists')
    }   
    const newuser=await this.UserRepository.create(signupDto)
    const token=generateToken(newuser)
    sendEmail(newuser.email,"Verify your email",`<H1>Verify your email</H1>
      <a href='http://localhost:3000/verify/token=${token}'>Verify</a>`)
    return {message:'click on the link to verify your email'}
  }
  async verify(token:string){
    const decoded=await verifyToken(token)
    if(!decoded){
      throw new BadRequestException('Invalid token')
    }
    const {email,id}=decoded
    const user=await this.UserRepository.findByEmail(email)
    if(!user){
      throw new NotFoundException('User not found')
    }
    const updateduser=await this.UserRepository.updateById(id,{isVerified:true})
    return {message:'User verified successfully',updateduser}
   
  }
 async login(loginDto:loginDto){
    const user=await this.UserRepository.findByEmail(loginDto.email)
    if(!user){
      throw new NotFoundException('User not found')
    }
    if(user.password!==loginDto.password){
      throw new BadRequestException('Invalid password')
    }
    if(!user.isVerified){
      throw new BadRequestException('User is not verified')
    }
    const token=generateToken(user)
    return {message:'User logged in successfully',token}
 }
 async forgotPassword(email:string){
    const user=await this.UserRepository.findByEmail(email)
    if(!user){
      throw new NotFoundException('User not found')
    }
    const otp=generateOtp()
    sendEmail(user.email,"Reset your password",`<H1>Reset your password</H1>
     <p>${otp}</p>`)
    return {message:'ceck your email get otp'}
 }
 async resetPassword(email:string,otp:string,password:string){
    const user=await this.UserRepository.findByEmail(email)
    if(!user){
      throw new NotFoundException('User not found')
    }
    if(user.otp!==otp){
      throw new BadRequestException('Invalid otp')
    }
    await this.UserRepository.updateById(user.email,{password,otp:''})
    return {message:'User password reset successfully'}
 }
}
