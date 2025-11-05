import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({timestamps:true,virtuals:true,discriminatorKey:"role"})
export class admin{
    fullname:string
    age:number
    @Prop({type:String})
    whatsapplink:string
}
export const Adminschama=SchemaFactory.createForClass(admin)