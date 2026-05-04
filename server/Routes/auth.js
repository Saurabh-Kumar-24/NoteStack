const express = require("express");
const router = express.Router();
const authController = require("../Controllers/AuthController");
const multer = require("multer");
const dotenv = require("dotenv");
const cloudinary = require("cloudinary");
const User = require("../Models/User");
const Notes = require("../Models/Notes");


dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const destinationPath = "./images";
        cb(null, destinationPath);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now();
        cb(null, uniqueSuffix + file.originalname);
    },
});

var upload = multer({
    storage: storage
});

// Signup
router.post("/signup", upload.single("profileImage"), authController.signup);

// Login
router.post("/login", authController.login);

router.delete("/deleteUser/:id", async (req, res) => {
  try {

    const userId = req.params.id;

    await Notes.deleteMany({uploadedBy:userId});

   // await User.findByIdAndDelete(userId);
    await User.deleteOne({ _id: userId });

    res.status(200).json({
      message: "User and all notess upload deleted successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error deleting user",
    });
  }
});

router.put("/updateUser/:id", upload.single("profileImage"), async (req, res) => {
  try {

    const userId = req.params.id;

    const updateData = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      userBio: req.body.userBio,
    };

    if (req.file) {
      updateData.profileImage = `/images/${req.file.filename}`;
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    );

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error updating profile",
    });
  }
});



module.exports = router;