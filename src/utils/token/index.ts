import jwt from 'jsonwebtoken';
export const generateToken=(User)=>{
    const token=jwt.sign({id:User.id,email:User.email},process.env.JWT_SECRET,{expiresIn:'1h'})
    return token
}
export const verifyToken=(token:string)=>{
    const decoded=jwt.verify(token,process.env.JWT_SECRET) as {id:string,email:string}
    return decoded
}
