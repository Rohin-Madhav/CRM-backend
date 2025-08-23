const mongoose = require("mongoose");

const crmSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters long"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    match: [/\S+@\S+\.\S+/, "Please enter a valid email"],
  },
  role: {
    type: String,

    default: "customer",
  },
});

module.exports = mongoose.model("Datas", crmSchema);
