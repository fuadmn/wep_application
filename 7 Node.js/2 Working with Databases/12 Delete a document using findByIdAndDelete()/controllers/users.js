const User = require('../models/User')

// Read User All

exports.getUsers = async (req, res) => {
    const users = await User.find();
 res.json(users)
}

// Read One User

exports.getUserInfo = async (req, res) => {
    
    console.log("req.params,id", req.params.id)

    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).send('User not fund');

    res.json(user)
    
}

// Create User

exports.createUser = async (req, res) => {
    console.log("res.body", req.body);

    const user = new User(req.body);

    const saved = await user.save();

    res.status(201).json(saved)

}

// Update User

exports.updateUser = async (req, res) => {
    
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

exports.deleteUser = async (req, res) => {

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