import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, required: true, unique: true },
  partyId: { type: mongoose.Schema.Types.ObjectId, ref: "Party", required: true },
  transportId: { type: mongoose.Schema.Types.ObjectId, ref: "Transport", required: true },
  bookingDate: { type: Date, required: true },
  pickupTime: { type: Date },
  dropoffTime: { type: Date },
  status: { type: String, enum: ["pending", "confirmed", "in_progress", "completed", "cancelled"], default: "pending" },
  amount: { type: Number },
  notes: { type: String, trim: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

// Create separate connection for bookings database
const bookingConnection = mongoose.createConnection("mongodb+srv://kavin:n6fu9xtu@cluster0.ho6x3.mongodb.net/bookings?retryWrites=true&w=majority&appName=Cluster0");

export default bookingConnection.model("Booking", bookingSchema);
