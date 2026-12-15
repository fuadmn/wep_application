let users = [
    { id: 1, name: 'Layla'},
    { id: 2, name: 'Axamed'},
]
exports.getUsers = (req, res) => {
 res.json(users)
}

exports.getUserInfo = (req, res) => {
    
    const user = users.find(u => u.id == req.params.id)

    if (!user) return res.status(404).send('User not fund');

    res.json(user)
    
}