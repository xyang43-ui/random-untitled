const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Ensure directories exist
const uploadDir = path.join(__dirname, 'uploads');
const dbPath = path.join(__dirname, 'db.json');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
if (!fs.existsSync(dbPath)) fs.writeFileSync(dbPath, JSON.stringify([]));

// Multer Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// API Routes
app.post('/api/upload', upload.single('media'), (req, res) => {
  const { prompt } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).send('No file uploaded.');
  }

  // Save metadata to "database" (JSON file)
  const db = JSON.parse(fs.readFileSync(dbPath));
  const entry = {
    id: Date.now(),
    prompt: prompt,
    filename: file.filename,
    originalName: file.originalname,
    mimetype: file.mimetype,
    timestamp: new Date().toISOString()
  };
  db.push(entry);
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  console.log(`New contribution for prompt: "${prompt}"`);
  res.status(200).json({ message: 'Success', entry });
});

// Serve static files
app.use('/uploads', express.static(uploadDir));

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
