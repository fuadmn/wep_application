let users = [
    { id: 1, name: 'Layla'},
    { id: 2, name: 'Axamed'},
]
exports.getUsers = (req, res) => {
 res.json(users)
}