const express = require('express');
const expressLayouts = require("express-ejs-layouts");
const path = require('path');

const indexRouter = require('./routes/index');
const projectsRouter = require('./routes/projects');

const app = express();
const PORT = process.env.PORT || 3000;
const ejs = require("ejs");
// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(expressLayouts);
app.set("layout","layout");
// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRouter);
app.use('/projects', projectsRouter);

// 404 handler (simple)
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
