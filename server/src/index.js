require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const posts = require('./routes/posts');
const categories = require('./routes/categories');
const auth = require('./routes/auth');
const uploads = require('./routes/uploads');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/posts', posts);
app.use('/api/categories', categories);
app.use('/api/auth', auth);
app.use('/api/uploads', uploads);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`Server listening on ${PORT}`)))
  .catch((err) => console.error(err));
