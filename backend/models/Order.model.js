import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  items: Array,
  email: String,
  paymentStatus: String,
  transactionId: String,
}, { timestamps: true });


const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);

export default Order;
