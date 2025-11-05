import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { user } from './user.schama';

@Injectable()
export class UserRepository {
  constructor(@InjectModel(user.name) private userModel: Model<user>) {}

  async create(data: Partial<user>): Promise<user> {
    const user = new this.userModel(data);
    return user.save();
  }

  async findByEmail(email: string): Promise<user | null> {
    return this.userModel.findOne({ email });
  }

  async findById(id: string): Promise<user | null> {
    return this.userModel.findById(id);
  }
  async updateById(id: string, data: Partial<user>): Promise<user|null> {
    return this.userModel.findByIdAndUpdate(id, data, { new: true });
  }
}
  