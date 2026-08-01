const router = require('express').Router(); const { protect, authorize } = require('../middleware/auth'); const c = require('../controllers/reportController');
router.use(require('../middleware/database'));
router.get('/attendance/pdf', protect, authorize('admin'), c.pdf('attendance')); router.get('/grades/pdf', protect, authorize('admin'), c.pdf('grades')); module.exports = router;
