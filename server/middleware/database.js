const connectDatabase = require('../config/db');
module.exports = async (req, res, next) => { try { await connectDatabase(); next(); } catch (error) { next(error); } };
