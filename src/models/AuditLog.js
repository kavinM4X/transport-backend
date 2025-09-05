import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema({
  entity: { type: String, required: true },
  entityId: { type: mongoose.Schema.Types.ObjectId, required: true },
  action: { type: String, enum: ["create","update","delete"], required: true },
  changes: { type: Object },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

// Create separate connection for audit_logs database
const auditConnection = mongoose.createConnection("mongodb+srv://kavin:n6fu9xtu@cluster0.ho6x3.mongodb.net/audit_logs?retryWrites=true&w=majority&appName=Cluster0");

export default auditConnection.model("AuditLog", auditLogSchema);
