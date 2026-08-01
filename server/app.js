require('dotenv').config(); const express = require('express'); const cors = require('cors'); const morgan = require('morgan'); const path = require('path'); const connectDatabase = require('./config/db'); const { notFound, errorHandler } = require('./middleware/error');
const app = express(); app.use(cors()); app.use(express.json({ limit: '1mb' })); if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));
app.get('/api/health', async (req,res) => { try { await connectDatabase(); res.json({ status:'ok', database:'connected' }); } catch(e) { res.status(503).json({ status:'degraded', database:'disconnected', message:e.message }); } });
app.use('/api/auth', require('./routes/authRoutes')); app.use('/api', require('./routes/academicRoutes')); app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api', notFound);
app.use(express.static(path.join(__dirname, '../client'))); app.get('*', (req,res) => res.sendFile(path.join(__dirname, '../client/index.html'))); app.use(notFound); app.use(errorHandler); module.exports = app;
