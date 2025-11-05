export declare class user {
    fname: string;
    lname: string;
    age: number;
    email: string;
    password: string;
    isVerified: boolean;
}
export declare const userparentschama: import("mongoose").Schema<user, import("mongoose").Model<user, any, any, any, import("mongoose").Document<unknown, any, user, any, {}> & user & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, user, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<user>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<user> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
