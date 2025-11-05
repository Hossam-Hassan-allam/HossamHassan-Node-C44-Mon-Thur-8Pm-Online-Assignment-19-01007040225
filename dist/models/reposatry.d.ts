import { Model, RootFilterQuery, ProjectionType, QueryOptions, UpdateQuery } from "mongoose";
export declare class reposatry<T> {
    private readonly model;
    constructor(model: Model<T>);
    findAll(filter: RootFilterQuery<T>, projection?: ProjectionType<T>, option?: (QueryOptions<T>) | null | undefined): Promise<T[]>;
    findOnewithid(id: string): Promise<T | null>;
    create(item: T): Promise<T>;
    update(filter: RootFilterQuery<T>, Update: UpdateQuery<T>): Promise<T | null>;
    deleteonewithid(id: string): Promise<T | null>;
}
