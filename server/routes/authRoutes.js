const router = require('express').Router(); const c = require('../controllers/authController'); const { protect } = require('../middleware/auth');
router.use(require('../middleware/database'));
router.post('/login', c.login); router.get('/me', protect, c.me); router.patch('/profile', protect, c.updateProfile); module.exports = router;
