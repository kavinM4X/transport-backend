import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["admin","staff"], default: "staff" }
}, { timestamps: true });

// Create separate connection for users database
const userConnection = mongoose.createConnection("mongodb+srv://kavin:n6fu9xtu@cluster0.ho6x3.mongodb.net/users?retryWrites=true&w=majority&appName=Cluster0");

export default userConnection.model("User", userSchema);
