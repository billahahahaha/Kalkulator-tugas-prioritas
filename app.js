const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const expressLayouts = require('express-ejs-layouts');

const { sequelize } = require('./models');
const indexRoutes = require('./routes/index');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = 3000;

// setting view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

// middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// routes
app.use('/', indexRoutes);
app.use('/tasks', taskRoutes);

// sync database lalu jalankan server
sequelize.sync().then(() => {
  console.log('Database synced');
  app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Gagal sync DB:', err);
});
