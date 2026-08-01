const app = require('./app'); const connectDatabase = require('./config/db'); const port = process.env.PORT || 5000;
connectDatabase().then(() => app.listen(port, () => console.log(`EduSphere running on http://localhost:${port}`))).catch(err => { console.error(`Database connection failed: ${err.message}`); process.exit(1); });
