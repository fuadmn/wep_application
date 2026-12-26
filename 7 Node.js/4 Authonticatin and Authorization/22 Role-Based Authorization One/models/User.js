import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    email: { type: String, unique: true }, //unique email yusoonoqonin 
    password: String,
    role: {
        type: String,
        enum: ["User","admin"],
        default: "user"
    }
})


// Hash password before saving

userSchema.pre('save', async function () {

    // if the password has been the same
    if(!this.isModified('password')) return ;

     const salt = await bcrypt.genSalt(10);
     this.password = await bcrypt.hash(this.password, salt)
     

})

// Method to compare password

userSchema.methods.comparePassword = function (inputPassword) {
    return bcrypt.compare(inputPassword, this.password)
}

const User = mongoose.model("User",userSchema)

export default User;

