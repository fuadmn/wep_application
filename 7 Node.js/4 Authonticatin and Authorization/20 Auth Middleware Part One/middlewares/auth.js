import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {

    const token = req.headers.authorization?.split(" ")[1];

    console.log("token info", token);

    // Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMmU3YzlkYTFmMTEzY2Y5MTY0MzM4YSIsImlhdCI6MTc5ODIxMjQ0MywiZXhwIjoxNzk4ODE3MjQzfQ.dDRvOU7Jn7skx1BoMVfzy0I-1AeqL3I36cyFEP tAqwo

    console.log(" req.headers.authorization",  req.headers.authorization
    )

    next();

}