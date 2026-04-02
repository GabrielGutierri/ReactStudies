const express = require('express');
const router = express.Router();
const authorizationController = require('../controller/authorizationController');
const authorizationValidation = require('../middlewares/aauthorizationValidation');

router.post('/', authorizationValidation, authorizationController.create);
router.put('/', authorizationValidation, authorizationController.update);
router.put('/deliver', authorizationController.markAsDelivered);
router.delete('/', authorizationController.delete);
router.get('/', authorizationController.list);
router.get('/delivered', authorizationController.listDelivered);

module.exports = router;
