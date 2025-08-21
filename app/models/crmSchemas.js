const mongoose = require("mongoose");

const crmSchema = new mongoose.Schema({
  username: String,
  password: String,
  email: String,
  role: String,
});

module.exports = mongoose.model("Datas", crmSchema);