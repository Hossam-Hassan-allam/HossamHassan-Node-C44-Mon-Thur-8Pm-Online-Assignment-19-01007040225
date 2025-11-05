import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, ProjectionType, Query, QueryOptions, Types } from 'mongoose';
import { reposatry } from '../reposatry';
import { admin } from './admin.schama';

@Injectable()
export class AdminRepo extends reposatry<admin> {
  constructor(@InjectModel(admin.name) private readonly adminModel: Model<admin>) {
    super(adminModel);
  }
}
