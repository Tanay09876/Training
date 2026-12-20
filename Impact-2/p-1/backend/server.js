// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const dotenv = require('dotenv');

// dotenv.config();

// const User = require('./models/user'); // FIXED

// const app = express();
// app.use(express.json());

// // DB CONNECT
// mongoose.connect(process.env.MONGO_URL)
//     .then(() => console.log("connection Setup"))
//     .catch((error) => console.log("connection Failed", error));


// // REGISTER
// app.post("/register", async (req, res) => {
//     try {
//         const { name, email, password, role } = req.body;

//         const existingUser = await User.findOne({ email });
//         if (existingUser) return res.status(400).json({ error: "User Already Exist" });

//         const hashed = await bcrypt.hash(password, 10);

//         const newUser = new User({ name, email, password: hashed, role });
//         await newUser.save();

//         res.status(201).json({ message: "User Created" });

//     } catch (error) {
//         res.status(500).json({ error: "Server Error" });
//     }
// });


// // LOGIN
// app.post("/login", async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         const foundUser = await User.findOne({ email });
//         if (!foundUser) return res.status(400).json({ error: "User Not Found" });

//         const isMatch = await bcrypt.compare(password, foundUser.password);
//         if (!isMatch) return res.status(400).json({ error: "Invalid Credentials" });

//         const token = jwt.sign(
//             { id: foundUser._id, email: foundUser.email, role: foundUser.role },
//             process.env.SECRET_KEY,   // FIXED
//             { expiresIn: "1h" }
//         );

//         res.json({ message: "Login Successfully", token });

//     } catch (error) {
//         res.status(500).json({ error: "Server Error" });
//     }
// });


// // AUTH MIDDLEWARE
// const authenticateToken = (req, res, next) => {
//     const authHeader = req.headers["authorization"];
//     const token = authHeader?.split(" ")[1];

//     if (!token) return res.status(400).json({ message: "Token Required" });

//     jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
//         if (err) return res.status(403).json({ error: "Invalid Token" });

//         req.user = user;
//         next();
//     });
// };


// // PROFILE ROUTE
// app.get("/profile", authenticateToken, async (req, res) => {
//     try {
//         const userData = await User.findById(req.user.id).select("-password");

//         if (!userData) return res.status(404).json({ message: "User not found" });

//         res.json({
//             message: "User Profile Fetched Successfully",
//             user: userData
//         });

//     } catch (error) {
//         res.status(500).json({ message: "Server Error" });
//     }
// });


// // ROLE MIDDLEWARE
// const authorizeRole = (role) => {
//     return (req, res, next) => {
//         if (req.user.role !== role)
//             return res.status(403).json({ error: "Access Denied !!!" });
//         next();
//     };
// };


// // ADMIN ROUTE
// app.get("/admin", authenticateToken, authorizeRole("admin"), (req, res) => {
//     res.json({ message: "Welcome User!!!!" });
// });


// // SERVER START
// app.listen(process.env.PORT, () => {
//     console.log(`Server Started on Port ${process.env.PORT}`);
// });



const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
