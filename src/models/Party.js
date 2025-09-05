import mongoose from "mongoose";

const partySchema = new mongoose.Schema({
  serialNo: { type: Number, index: true },
  partyName: { type: String, required: true, trim: true },
  phone: { type: String, trim: true },
  batchFrom: { type: Date },
  batchTo: { type: Date },
  place: { type: String, trim: true },
  sellingPlace: { type: String, trim: true },
  quantity: { type: Number },
  reminder: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

// Create separate connection for parties database
const partyConnection = mongoose.createConnection("mongodb+srv://kavin:n6fu9xtu@cluster0.ho6x3.mongodb.net/parties?retryWrites=true&w=majority&appName=Cluster0");

export default partyConnection.model("Party", partySchema);
