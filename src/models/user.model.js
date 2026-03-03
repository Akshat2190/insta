const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "User name already exists"],
        required: [true, "User name is required"],
    },
    email: {
        type: String,
        unique: [true, "Email already exists"],
        required: [true, "Email is required"]
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    bio: String,

    profileImage: {
        type: String,
        default: "https://ik.imagekit.io/pbykcoara/avatar-default-user-profile-icon-simple-flat-vector-57234190.avif",
    }
})

const userModel = mongoose.model("User", userSchema);
module.exports = userModel;