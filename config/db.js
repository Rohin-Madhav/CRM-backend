const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://rohinmadhavk7:rohin123@cluster0.racngkg.mongodb.net/mydb?retryWrites=true&w=majority&appName=Cluster0");
    console.log("MongoDB connected");
  } catch (err) {
    console.error("mongoDB connecting :", err);
    process.exit(1);
  }
};

module.exports = connectDB