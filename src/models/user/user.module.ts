import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { user, userparentschama } from "./user.schama";
import { admin, Adminschama } from "../admin/admin.schama";
import { UserRepository } from "./user.repo";

@Module({
    imports:[MongooseModule.forFeature([{name:user.name,schema:userparentschama,discriminators:[{name:admin.name,schema:Adminschama}]}])],
    exports:[UserRepository],
    providers:[UserRepository]
})
export class UserModule {}