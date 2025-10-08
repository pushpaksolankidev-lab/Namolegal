const express = require('express');
const router = express.Router();

const legalController = require('../controllers/legal.controller');
const  authMiddleware = require('../middlewares/auth.middleware')


// /*-------------------------legal------------------------------*\
router.post("/legalRegister",authMiddleware, legalController.legalRegister);
router.post("/legal-list",authMiddleware, legalController.legalList);
router.delete("/legal-delete/:id",authMiddleware, legalController.legalDelete);
router.put("/legal-update/:id", authMiddleware, legalController.legalUpdate);



module.exports = router