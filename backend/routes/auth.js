const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json("No token provided");
  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json("Invalid token format");
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json("Invalid token");
    req.userId = decoded.id;
    req.isSudo = decoded.isSudo || false;
    next();
  });
}

// SUDO MIDDLEWARE
function requireSudo(req, res, next) {
  if (!req.isSudo) return res.status(403).json("Sudo access required");
  next();
}

// PSEUDO (GUEST) MIDDLEWARE
function requirePseudo(req, res, next) {
  if (req.isSudo) return res.status(403).json("Pseudo access only");
  next();
}

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    // Make the first user or a specific email sudo
    const isFirstUser = (await User.countDocuments({})) === 0;
    const isSudo = isFirstUser || req.body.email === "admin@investsmart.com";

    const newUser = new User({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
    });

    const user = await newUser.save();
    // Return isSudo in response for client awareness
    res.status(201).json({ ...user._doc, isSudo });
  } catch (err) {
    res.status(500).json(err);
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(400).json("User not found");

    const validPassword = await bcrypt.compare(
      req.body.password,
      user.password
    );
    if (!validPassword) return res.status(400).json("Wrong password");

    // Sudo logic: first user or specific email
    const isFirstUser = (await User.countDocuments({})) === 1 && user.email === req.body.email;
    const isSudo = isFirstUser || user.email === "admin@investsmart.com";

    const token = jwt.sign(
      { id: user._id, isSudo },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({ token, user, isSudo });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Example: Protect a route for sudo (admin) only
router.get("/sudo-check", verifyToken, requireSudo, (req, res) => {
  res.status(200).json({ message: "Sudo access granted" });
});

// Example: Protect a route for pseudo (non-sudo) only
router.get("/pseudo-check", verifyToken, requirePseudo, (req, res) => {
  res.status(200).json({ message: "Pseudo (non-sudo) access granted" });
});

module.exports = router;