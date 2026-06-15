// Manually

// const express = require('express');
// const router = express.Router();

// const { sendEmail } = require('../services/gmailService');

// router.post('/send', async (req, res) => {
//   try {
//     const { to, subject, message } = req.body;

//     const resumePath = './uploads/1779894125644-Resume_ShivaniBisht.pdf';

//     await sendEmail(to, subject, message, resumePath);

//     res.status(200).json({
//       message: 'Email sent successfully',
//     });
//   } catch (error) {
//     console.log(error);

//     res.status(500).json({
//       message: 'Failed to send email',
//     });
//   }
// });

// module.exports = router;

//dynamically
const authMiddleware = require('../middleware/authMiddleware');

const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const { sendEmail } = require('../services/gmailService');

router.post('/send', authMiddleware, async (req, res) => {
  try {
    const { to, subject, message } = req.body;

    const uploadsFolder = path.join(__dirname, '../uploads');

    const files = fs.readdirSync(uploadsFolder);

    if (files.length === 0) {
      return res.status(400).json({
        message: 'No resume found in uploads folder',
      });
    }

    // latest uploaded file
    const latestResume = files
      .map((file) => ({
        file,
        time: fs.statSync(path.join(uploadsFolder, file)).mtime.getTime(),
      }))
      .sort((a, b) => b.time - a.time)[0].file;

    const resumePath = path.join(uploadsFolder, latestResume);

    await sendEmail(to, subject, message, resumePath);

    res.status(200).json({
      message: 'Email sent successfully',
      attachedResume: latestResume,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: 'Failed to send email',
    });
  }
});

module.exports = router;
