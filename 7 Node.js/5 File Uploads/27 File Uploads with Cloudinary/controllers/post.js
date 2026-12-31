let posts = [
    { id: 1, name: 'Post 1'},
    { id: 2, name: 'Post 2'},
]

export const getPost = (req, res) => {
 res.json(post)
}


export const getPostsInfo = (req, res) => {
    
    const post = posts.find(u => u.id == req.params.id)

    if (!post) return res.status(404).send('Post not fund');

    res.json(post)
    
}