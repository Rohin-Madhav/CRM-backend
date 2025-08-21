require("dotenv").config();
const express = require("express");
const crmRoutes = require("./app/routes/crmRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", crmRoutes);

app.listen(PORT, () => {
  console.log(`localhost running in:${PORT}`);
});
