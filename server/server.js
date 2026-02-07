const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const multer = require('multer'); 
const path = require('path'); 
const User = require('./models/User');
const Animal = require('./models/Animal'); 
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());

app.use(cors()); // Frontend එකට සර්වර් එක සමඟ සම්බන්ධ වීමට අවසර දීම

// 📸 1. පින්තූර Upload කිරීම සඳහා Multer සැකසුම්
const storage = multer.diskStorage({
  destination: './uploads/', 
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  }
});

const upload = multer({ storage: storage });

// 📂 2. Uploads folder එක වෙබ් එකේ පෙන්වීමට හැකිවන පරිදි පත් කිරීමapp.use('/uploads', express.static('uploads'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB සම්බන්ධ කිරීම
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("Database connection error:", err));

// --- 1. Register API ---
app.post('/api/register', async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ userName, email, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: "User Registered Successfully" });
  } catch (err) {
    res.status(500).json({ error: "Registration Failed", details: err.message });
  }
});

// --- 2. Login API ---
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && await bcrypt.compare(password, user.password)) {
      res.json({ message: "Login Successful", userName: user.userName });
    } else {
      res.status(400).json({ error: "Invalid Credentials" });
    }
  } catch (err) {
    res.status(500).json({ error: "Login Error" });
  }
});

// --- 3. Animal Post API ---
// --- 3. Animal Post API (නිවැරදි කළ ආකාරය) ---
app.post('/api/animals', upload.single('image'), async (req, res) => {
  try {
    const { species, breed, condition, age, description, contact, postedBy, district, town } = req.body;
    
    const newAnimal = new Animal({
      species, breed, condition, age, description, contact, postedBy, district, town,
      // ⬇️ req.file.filename මගින් Multer ලබාදෙන නම ගබඩා කරයි
      image: req.file ? req.file.filename : "" 
    });

    await newAnimal.save();
    console.log("Saved Image Name:", req.file ? req.file.filename : "No image"); // පරීක්ෂා කිරීමට
    res.status(201).json({ message: "Animal Posted Successfully!" });
  } catch (err) {
    console.error("Upload Error:", err);
    res.status(500).json({ error: "Failed to post animal" });
  }
});

// --- 4. Get Animals API ---
app.get('/api/animals', async (req, res) => {
  try {
    const animals = await Animal.find().sort({ createdAt: -1 }); 
    res.json(animals);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch animals" });
  }
});

// --- 5. 🗑️ Delete Animal API (නිවැරදි කළ කොටස) ---
app.delete('/api/animals/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // එවන ලද ID එක MongoDB ID එකක්දැයි පරීක්ෂා කිරීම (Validation)
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid Animal ID format" });
    }

    const deletedAnimal = await Animal.findByIdAndDelete(id);

    if (!deletedAnimal) {
      return res.status(404).json({ error: "Post not found in database" });
    }

    console.log(`Post with ID ${id} deleted successfully.`);
    res.status(200).json({ message: "Post deleted successfully!" });
  } catch (err) {
    console.error("Delete Error details:", err);
    res.status(500).json({ error: "Internal Server Error while deleting" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));