import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  paymentId: { type: String, required: true, unique: true },
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true },
  amount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["cash", "card", "upi", "bank_transfer"], required: true },
  paymentStatus: { type: String, enum: ["pending", "completed", "failed", "refunded"], default: "pending" },
  paymentDate: { type: Date },
  transactionId: { type: String, trim: true },
  notes: { type: String, trim: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

// Create separate connection for payments database
const paymentConnection = mongoose.createConnection("mongodb+srv://kavin:n6fu9xtu@cluster0.ho6x3.mongodb.net/payments?retryWrites=true&w=majority&appName=Cluster0");

export default paymentConnection.model("Payment", paymentSchema);
