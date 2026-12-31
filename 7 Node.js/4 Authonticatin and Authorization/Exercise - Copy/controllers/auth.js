
import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'

// REGISTER NEW USER

export const register = async (req, res, next) => {

    let { title, email, author, publishedYear, genre, password } = req.body;

    try {
        email = email.toLowerCase();
        const  exists = await User.findOne({ email });

        if (exists) return res.status(400).json({ message: 'Email already in use' });

        const user = await User.create({ title, email, author, publishedYear, genre, password })
        
        const token = generateToken(user._id)

        res.status(201).json({ token })
        
    } catch (err) {
        console.log("error",err);
        next(err)
    }  }


        // LOGIN
export const login = async (req, res, next) => {

    let { password, email } = req.body;
  
    try {
        
        email = email.toLowerCase();

        const user = await User.findOne({ email });

        if (!user || !(await user.comparePassword(password))){
          return res.status(401).json({ message: "Invalid email or password" })
        }

        console.log("login info", user);
         
        const token = generateToken(user._id);

        res.json({ token })
        
    } catch (err) {
        next(err)
    }
}
