const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

// In-memory user storage
let users = [];
const JWT_SECRET = "your_secret_key_here";

// Home route
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to EMS Backend!",
    routes: {
      register: "/auth/register [POST]",
      login: "/auth/login [POST]",
      dashboard: "/dashboard [GET, protected]"
    }
  });
});

// Register route
app.post('/auth/register', async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) return res.status(400).json({ error: "All fields required" });
  if (users.find(u => u.email === email)) return res.status(400).json({ error: "Email already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: users.length + 1, email, password: hashedPassword, role };
  users.push(newUser);

  res.json({ message: "User registered", user: newUser });
});

// Login route
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ error: "Invalid email or password" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ error: "Invalid email or password" });

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// Auth middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
};

// Dashboard route (protected)
app.get('/dashboard', authMiddleware, (req, res) => {
  res.json({ message: "Welcome to the dashboard!", user: req.user });
});

// Start server on LAN
const PORT = 4000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on http://0.0.0.0:${PORT}`));

