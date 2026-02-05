const express = require('express');
const router = express.Router();
const projects = require('../data/projects');

router.get('/', (req, res) => {
  res.render('pages/projects', { projects });
});

module.exports = router;
