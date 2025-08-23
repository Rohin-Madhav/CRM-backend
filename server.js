require("dotenv").config();
const express = require("express");
const crmRoutes = require("./app/routes/crmRoutes");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 5000;


connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));

app.use("/api", crmRoutes);

app.listen(PORT, () => {
  console.log(`localhost running in:${PORT}`);
});
