const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email hlehle is required"],
      unique: true,
    },
    password: { type: String, required: [true, "Password is required"] },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    course: { type: String, required: true, enum: ["BSIT", "BSSS", "BOJT"] },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", UserSchema);
