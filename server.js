const express = require('express');
const dotenv = require('dotenv');
const sequelize = require('./config/database');

dotenv.config();

const app = express();
app.use(express.json());


app.use('/api/users', require('./routes/userRoutes'));

// connection of database 
sequelize.authenticate()
  .then(() => {
    console.log(' Database connected successfully');
    return sequelize.sync();
  })
  .then(() => {
    console.log(' Models synced');
    app.listen(process.env.PORT || 5000, () => {
      console.log(` Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch(err => console.error(' DB connection error:', err));
