import { Model } from 'mongoose';
import { reposatry } from '../reposatry';
import { admin } from './admin.schama';
export declare class AdminRepo extends reposatry<admin> {
    private readonly adminModel;
    constructor(adminModel: Model<admin>);
}
