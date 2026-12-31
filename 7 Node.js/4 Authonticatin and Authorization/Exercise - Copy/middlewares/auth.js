
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {

    const token = req.headers.authorization?.split(" ")[1];


    //  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMmU3YzlkYTFmMTEzY2Y5MTY0MzM4YSIsImlhdCI6MTc5ODIxMjQ0MywiZXhwIjoxNzk4ODE3MjQzfQ.dDRvOU7Jn7skx1BoMVfzy0I-1AeqL3I36cyFEP tAqwo

    if(!token) return res.status(401).json({message: "No token provided"})

    try {
        
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        console.log("decoded", decode);
        req.user = await User.findById(decode.id).select('-password')
        next();
        
    } catch (err) {
        res.status(401).json({ message: "Invalid or expired token"})
    }  }
