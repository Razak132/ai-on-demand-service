const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// REGISTER
router.post("/register", authController.register);

// LOGIN
router.post("/login", authController.login);

// ADMIN
router.get("/pending-mechanics", authController.getPendingMechanics);
router.put("/approve/:id", authController.approveMechanic);

module.exports = router;