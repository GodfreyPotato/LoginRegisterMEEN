const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    course: { type: String, required: true, enum: ["BSIT", "BSSS", "BOJT"] },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", UserSchema);
