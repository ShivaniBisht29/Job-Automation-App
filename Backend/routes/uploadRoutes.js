//API to upload resume
const authMiddleware = require('../middleware/authMiddleware');

const express = require('express');
const router = express.Router();
const multer = require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage });

router.post('/', authMiddleware, upload.single('resume'), (req, res) => {
  try {
    res.status(200).json({
      message: 'Resume uploaded successfully',
      file: req.file,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Upload failed',
    });
  }
});

module.exports = router;
