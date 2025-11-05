import { Model } from 'mongoose';
import { user } from './user.schama';
export declare class UserRepository {
    private userModel;
    constructor(userModel: Model<user>);
    create(data: Partial<user>): Promise<user>;
    findByEmail(email: string): Promise<user | null>;
    findById(id: string): Promise<user | null>;
    updateById(id: string, data: Partial<user>): Promise<user | null>;
}
