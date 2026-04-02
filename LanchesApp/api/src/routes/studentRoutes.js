const express = require('express');
const multer = require('multer');
const router = express.Router();
const studentController = require('../controller/studentController');
const studentValidation = require('../middlewares/studentValidation');
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', upload.single('photo'), studentValidation, studentController.create);
router.put('/:ra', upload.single('photo'), studentValidation, studentController.update);
router.delete('/:ra', studentController.delete);
router.get('/:ra', studentController.get);
router.get('/filter/getAll', studentController.getAll);

module.exports = router;
