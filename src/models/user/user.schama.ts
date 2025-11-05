import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({timestamps:true,virtuals:true,discriminatorKey:'role'})
export class user{
    @Prop({type:String})
    fname:string
    @Prop({type:String})
    lname:string
    @Prop({type:Number})
    age:number
    @Prop({type:String})
    email:string
    @Prop({type:String})
    password:string
    @Prop({type:Boolean,default:false})
    isVerified:boolean
    @Prop({type:String})
    otp:string
}

export const userparentschama=SchemaFactory.createForClass(user)
userparentschama.virtual('fullname',function(){
    return this.fname + ' ' + this.lname
})
