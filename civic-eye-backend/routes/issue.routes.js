const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

const protect = require('../middlewares/auth.middleware');
// --- THIS IS THE FIXED LINE ---
const { createIssue, getIssues, updateStatus } = require('../controllers/issueController');

router.post('/', protect, upload.single('image'), createIssue);
router.get('/', getIssues);
router.put('/:id', protect, updateStatus);

module.exports = router;``