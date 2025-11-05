export declare const generateToken: (User: any) => any;
export declare const verifyToken: (token: string) => {
    id: string;
    email: string;
};
