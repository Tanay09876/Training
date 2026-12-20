const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const sendOTPEmail = require("./utils/mailer");
const User = require("./models/User");
const bodyParser = require("body-parser");

dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

const otpStore = new Map();

// MongoDB Connection
mongoose.connect(
  "mongodb+srv://bateriwalatanay67:FWY7fbVbwZNlB8RW@cluster0.cce0ek7.mongodb.net/userDB?retryWrites=true&w=majority&appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error("MongoDB Connection Failed", err));

// Root
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Register
app.post("/registeruser", async (req, res) => {
  try {
    const { name, email, password, age } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, age });
    const result = await newUser.save();

    return res.status(201).json({ message: "User registered", user: result });
  } catch (error) {
    return res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

// Request OTP
app.post("/login-otp/request", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000;
    otpStore.set(email, { otp, expiresAt });

    await sendOTPEmail(email, otp);

    return res.status(200).json({ message: "OTP sent to email" });
  } catch (error) {
    return res.status(500).json({ message: "Error sending OTP", error: error.message });
  }
});

// Verify OTP
app.post("/login-otp/verify", async (req, res) => {
  try {
    const { email, otp } = req.body;
    const record = otpStore.get(email);

    if (!record) return res.status(400).json({ message: "OTP not requested" });
    if (Date.now() > record.expiresAt)
      return res.status(400).json({ message: "OTP expired" });
    if (record.otp !== otp)
      return res.status(400).json({ message: "Invalid OTP" });

    const user = await User.findOne({ email });
    otpStore.delete(email);

    return res.status(200).json({
      message: "OTP verified. Login successful.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "OTP verification failed", error: error.message });
  }
});

// Search by name or email
app.get("/users/search", async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ message: "Search query is required" });

    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } }
      ]
    }, { password: 0 });

    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: "Search failed", error: error.message });
  }
});

// Filter by age
app.get("/users/filter", async (req, res) => {
  try {
    const min = parseInt(req.query.min) || 0;
    const max = parseInt(req.query.max) || 100;

    const users = await User.find({ age: { $gte: min, $lte: max } }, { password: 0 });
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: "Error filtering users by age", error: error.message });
  }
});

// Get all users with pagination
app.get("/users", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 2;
    const skip = (page - 1) * limit;

    const users = await User.find({}, { password: 0 })
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments();
    const totalPages = Math.ceil(totalUsers / limit);

    return res.status(200).json({
      currentPage: page,
      totalPages,
      totalUsers,
      users
    });
  } catch (error) {
    return res.status(500).json({ message: "Pagination failed", error: error.message });
  }
});

// Get total user count
app.get("/users/count", async (req, res) => {
  try {
    const count = await User.countDocuments();
    return res.status(200).json({ totalUsers: count });
  } catch (error) {
    return res.status(500).json({ message: "Count failed", error: error.message });
  }
});

// Get latest registered user
app.get("/users/latest", async (req, res) => {
  try {
    const latestUser = await User.find({}, { password: 0 }).sort({ _id : -1 });
    if (!latestUser) {
      return res.status(404).json({ message: "No users found" });
    }
    return res.status(200).json(latestUser);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch latest user", error: error.message });
  }
});

// Get user by ID
app.get("/users/:id", async (req, res, next) => {
  const { id } = req.params;
  if (id.toLowerCase() === "search" || id.toLowerCase() === "latest") return next();
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    const user = await User.findById(id, { password: 0 });
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: "Error", error: error.message });
  }
});

// Update user
app.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    const { password, ...rest } = req.body;
    let updateData = { ...rest };
    if (password) updateData.password = await bcrypt.hash(password, 10);

    const updated = await User.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) return res.status(404).json({ message: "User not found" });

    return res.status(200).json({ message: "User updated", user: updated });
  } catch (error) {
    return res.status(500).json({ message: "Error", error: error.message });
  }
});

// Delete user
app.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ message: "User deleted", user: deleted });
  } catch (error) {
    return res.status(500).json({ message: "Error", error: error.message });
  }
});

// Start Server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
