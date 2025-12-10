const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/reglogin");
    console.log("running");
  } catch (e) {
    console.log("Error running db");
    process.exit(1);
  }
};

module.exports = connectDb;
