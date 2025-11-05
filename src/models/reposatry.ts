import { Model, RootFilterQuery, ProjectionType, QueryOptions, UpdateQuery } from "mongoose";

export class reposatry<T> {
    constructor(private readonly model:Model<T>) {}
    async findAll(filter:RootFilterQuery<T>,projection?:ProjectionType<T>,option?:(QueryOptions<T>) | null | undefined):Promise<T[]> {
        return  this.model.find(filter,projection,option)
    }
    async findOnewithid(id:string):Promise<T|null> {
        return  this.model.findById(id)
    }
    async create(item:T):Promise<T> {
        return  this.model.create(item);
    }
    async update(filter:RootFilterQuery<T>,Update:UpdateQuery<T>):Promise<T|null> {
        return  this.model.findByIdAndUpdate(filter,Update)
    }
    async deleteonewithid(id:string):Promise<T|null> {
        return   this.model.findByIdAndDelete(id)
    }
}
