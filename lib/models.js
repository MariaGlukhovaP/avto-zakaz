import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema({
  login: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fio: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  role: { type: String, default: "user" },
});

const CarSchema = new Schema({
  name: { type: String, required: true },
  class: { type: String, required: true },
  bodyType: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
});

const OrderSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  carId: { type: Schema.Types.ObjectId, ref: "Car", required: true },
  startDate: { type: String, required: true },
  receiptMethod: { type: String, required: true },
  paymentMethod: { type: String, required: true },
  status: { type: String, default: "Новая" },
});

const ReviewSchema = new Schema({
  orderId: { type: Schema.Types.ObjectId, ref: "Order", required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, required: true },
});

export const User = models.User || mongoose.model("User", UserSchema);
export const Car = models.Car || mongoose.model("Car", CarSchema);
export const Order = models.Order || mongoose.model("Order", OrderSchema);
export const Review = models.Review || mongoose.model("Review", ReviewSchema);
