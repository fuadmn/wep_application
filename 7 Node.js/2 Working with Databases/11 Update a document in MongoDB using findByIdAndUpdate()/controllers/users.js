const User = require('../models/User')

exports.getUsers = async (req, res) => {
    const users = await User.find();
 res.json(users)
}

exports.getUserInfo = (req, res) => {
    
    const user = users.find(u => u.id == req.params.id)

    if (!user) return res.status(404).send('User not fund');

    res.json(user)
    
}

exports.createUser = async (req, res) => {
    console.log("res.body", req.body);

    const user = new User(req.body);

    const saved = await user.save();

    res.status(201).json(saved)

}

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