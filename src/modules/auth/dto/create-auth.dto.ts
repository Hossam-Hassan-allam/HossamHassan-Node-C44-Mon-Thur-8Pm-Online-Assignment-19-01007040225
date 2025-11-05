import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class signupDto {
 @IsEmail()
@IsNotEmpty({message:'email is required'})
  email:string;
 @MinLength(6,{message:'password must be at least 6 characters'})
@IsNotEmpty({message:'password is required'})
  password:string;
@IsNotEmpty({message:'fname is required'})
  fname:string;
@IsNotEmpty({message:'lname is required'})
  lname:string;
@IsNotEmpty({message:'age is required'})
  age:number
}
export class loginDto {
 @IsEmail()
@IsNotEmpty({message:'email is required'})
  email:string;
@MinLength(6,{message:'password must be at least 6 characters'})
@IsNotEmpty({message:'password is required'})
  password:string
}
export class forgotPasswordDto {
@IsEmail()
@IsNotEmpty({message:'email is required'})
  email:string
}
export class resetPasswordDto {
@IsEmail()
@IsNotEmpty({message:'email is required'})
  email:string
@MinLength(6,{message:'password must be at least 6 characters'})
@IsNotEmpty({message:'password is required'})
  password:string
@IsNotEmpty({message:'otp is required'})
  otp:string
}


