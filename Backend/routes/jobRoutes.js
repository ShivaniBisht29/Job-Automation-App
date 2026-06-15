const express = require('express');
const router = express.Router();

const { searchJobs } = require('../services/jobSearchService');

router.get('/', async (req, res) => {
  try {
    const keyword = req.query.keyword || '';
    const type = req.query.type || '';

    const jobs = await searchJobs(keyword, type);

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching jobs',
    });
  }
});

module.exports = router;
