import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const router = express.Router();

const SECRET_KEY = "aivot"; // Replace with an environment variable in production

// Hardcoded admin credentials (replace with a secure database in production)
const admins = [
  { email: "admin1@example.com", password: bcrypt.hashSync("password123", 10) },
  { email: "admin2@example.com", password: bcrypt.hashSync("password456", 10) },
  { email: "abhimanyu@gmail.com", password: bcrypt.hashSync("Abhimanyu@123", 10) },
  { email: "ajitpawar@gmail.com", password: bcrypt.hashSync("Ajitpawar@123", 10) },
];

// Login Route
router.post("/upload", async (req, res) => {
  const { email, password } = req.body;

  const admin = admins.find((admin) => admin.email === email);

  if (!admin) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const isPasswordValid = await bcrypt.compare(password, admin.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // Generate JWT
  const token = jwt.sign({ email: admin.email }, SECRET_KEY, { expiresIn: "1h" });

  res.json({ token });
});

// Export the router as the default export
export default router;
