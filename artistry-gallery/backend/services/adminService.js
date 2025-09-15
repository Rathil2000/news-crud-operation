import jwt from 'jsonwebtoken';
import adminModel from '../models/adminModel.js';

const generateToken = async (id)=> {
    return  jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "1d"})
}

export const loginAdmin =async(email,password)=> {
    const admin = await adminModel.findOne({email});
    if(admin && (await admin.matchPassword(password))){
        return {token:generateToken(admin._id)};
    }else{
        throw new Error("Invalid email or password");   
    }
}