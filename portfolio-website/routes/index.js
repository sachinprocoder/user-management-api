const express = require('express');
const router = express.Router();

const aboutData = require('../data/about');
const projectData = require('../data/projects');
const testimonialData = require('../data/testimonials');
const contactData = require('../data/contact');

router.get('/', (req, res) => {
  res.render('pages/home', {
    about: aboutData,
    projects: projectData,
    testimonials: testimonialData,
    contact: contactData
  });
});

router.get('/about', (req, res) => {
  res.render('pages/about', { about: aboutData });
});

router.get('/testimonials', (req, res) => {
  res.render('pages/testimonials', { testimonials: testimonialData });
});

router.get('/contact', (req, res) => {
  res.render('pages/contact', { contact: contactData });
});

module.exports = router;
