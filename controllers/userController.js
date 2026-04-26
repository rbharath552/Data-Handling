import userModel from "../models/userModel.js";

export const createUser = async (req, res) => {
  try {
    const { name, age, email} = req.body;
    
     
    if (!name || name.trim() === "") {
      return res.status(400).json({
        message: "Name is required",
      });
    }

    if (!email || email.trim() === "") {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    const creating = await userModel.create({ name, age, email});
    res.status(201).json({ message: "Created Successfully", creating });
  } 
  catch (err) {
    console.log("Error", err);
    res.status(500).json({ message: "Error", err });
  }
};

export const getUser = async (req, res) => {
  try {
    const getting = await userModel.find();
    res.status(200).json({ message: "successfully fetched", getting });
  } 
  catch (err) {
    console.log("Error", err);
    res.status(500).json({ message: "Error", err });
  }
};

export const getTotalUsers = async (req, res) => {
  try {

    const totalUsers = await userModel.countDocuments();

    res.status(200).json({
      message: "Total users count fetched successfully",
      totalUsers,
    });

  } 
  catch (err) {

    console.log("Error", err);

    res.status(500).json({
      message: "Error",
      err,
    });
  }
};