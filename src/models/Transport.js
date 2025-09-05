import mongoose from "mongoose";

const transportSchema = new mongoose.Schema({
  transportId: { type: String, required: true, unique: true },
  vehicleNumber: { type: String, required: true, trim: true },
  driverName: { type: String, trim: true },
  driverPhone: { type: String, trim: true },
  route: { type: String, trim: true },
  capacity: { type: Number },
  status: { type: String, enum: ["active", "inactive", "maintenance"], default: "active" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

// Create separate connection for transports database
const transportConnection = mongoose.createConnection("mongodb+srv://kavin:n6fu9xtu@cluster0.ho6x3.mongodb.net/transports?retryWrites=true&w=majority&appName=Cluster0");

export default transportConnection.model("Transport", transportSchema);
