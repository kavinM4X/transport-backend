import mongoose from "mongoose";

export async function connectToDatabase() {
  // Set strict query mode for all connections
  mongoose.set("strictQuery", true);
  
  // Each model now has its own database connection
  // No need for a default connection since each model creates its own
  console.log("✅ Separate database connections configured:");
  console.log("   • users → users database");
  console.log("   • parties → parties database");
  console.log("   • transports → transports database");
  console.log("   • bookings → bookings database");
  console.log("   • payments → payments database");
  console.log("   • audit_logs → audit_logs database");
}
