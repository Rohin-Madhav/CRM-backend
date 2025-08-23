const Datas = require("../models/crmSchemas");
const bcrypt = require("bcrypt");
require("dotenv").config();
const jwt = require("jsonwebtoken");

exports.getData = async (req, res) => {
  try {
    const customersData = await Datas.find(req.query);
    res.status(200).json(customersData);
  } catch (error) {
    res
      .status(404)
      .json({ message: "Error finding data", error: error.message });
  }
};

exports.addData = async (req, res) => {
  try {
    const cases = await Datas.create(req.body);
    res.status(201).json(cases);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error in adding data", error: error.message });
  }
};
exports.updateData = async (req, res) => {
  try {
    const updatedData = await Datas.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteData = async (req, res) => {
  try {
    const deletedData = await Datas.findByIdAndDelete(req.params.id);
    if (!deletedData) {
      return res.status(404).json({ message: "Data not found" });
    }
    res
      .status(200)
      .json({ message: "Data deleted successfully", data: deletedData });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting data", error: error.message });
  }
};

exports.registerCustomer = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newCustomer = new Datas({
      username,
      email,
      password: hashedPassword,
      role:"customer"
    });

    await newCustomer.save();
    res.status(201).send("User registered successfully");
  } catch (error) {
    res.status(500).send("Error registering user: " + error.message);
  }
};
exports.loginCustomer = async (req, res) => {
  try {
    const { email, password } = req.body;

    const customer = await Datas.findOne({ email });
    if (!customer) {
      return res.status(404).send("User not found");
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(401).send("Invalid credentials");
    }

   
    const token = jwt.sign(
      { userId: customer._id, role: customer.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token, 
    });
  } catch (error) {
    res.status(500).send("Error logging in user: " + error.message);
  }
};
