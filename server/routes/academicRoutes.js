const router = require('express').Router(); const c = require('../controllers/academicController'); const { protect, authorize } = require('../middleware/auth');
router.use(['/students', '/teachers', '/attendance', '/grades', '/dashboard', '/my'], require('../middleware/database'));
const crud = (path,type, roles) => { router.get(path, protect, authorize(...roles), c.list(type)); router.post(path, protect, authorize(...roles), c.create(type)); router.patch(`${path}/:id`, protect, authorize(...roles), c.update(type)); router.delete(`${path}/:id`, protect, authorize(...roles), c.remove(type)); };
crud('/students','students',['admin']); crud('/teachers','teachers',['admin']); crud('/attendance','attendance',['admin','teacher']); crud('/grades','grades',['admin','teacher']);
router.get('/dashboard', protect, c.dashboard); router.get('/my/attendance', protect, authorize('student'), c.myRecords('attendance')); router.get('/my/grades', protect, authorize('student'), c.myRecords('grades'));
module.exports = router;
