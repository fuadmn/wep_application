import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'

// Read User All

export const getUsers = async (req, res) => {
    const users = await User.find();
 res.json(users)
}

// Read One User

export const getUserInfo = async (req, res) => {
    
    console.log("req.params,id", req.params.id)

    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).send('User not fund');

    res.json(user)
    
}

// Create User

export const createUser = async (req, res) => {
    console.log("res.body", req.body);

    const user = new User(req.body);

    const saved = await user.save();

    res.status(201).json(saved)

}

// Update User

export const updateUser = async (req, res) => {
    
    const { id } = req.params;

    try {
        const updateUser = await User.findByIdAndUpdate(id, req.body, { new: true });

        if (!updateUser) {
            return res.status(404).send("User not found")
        }
        res.json(updateUser)
    } catch (error) {
        
        res.status(500).send("Server error")
    }
}

// Delete User

export const deleteUser = async (req, res) => {

    const { id } = req.params;

    try {
        
        const deleteUser = await User.findByIdAndDelete(id);
        if (!deleteUser) {
            return res.status(404).send("User not found")
        }

        res.send(`User with id ${id} deleted`)
        
    } catch (error) {
        req.status(500).send('Server error')
    }
}


// REGISTER NEW USER

export const register = async (req, res, next) => {

    let { name, password, email } = req.body;

    try {
        email = email.toLowerCase();
        const  exists = await User.findOne({ email });

        if (exists) return res.status(400).json({ message: 'Email already in use' });

        const user = await User.create({name, password, email})
        
        const token = generateToken(user._id)

        res.status(201).json({ token })
        
    } catch (err) {
        console.log("error",err);
        next(err)
    }
}