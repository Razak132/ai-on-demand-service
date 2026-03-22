const express = require("express");
const router = express.Router();

const serviceController = require("../controllers/serviceController");

// get all services
router.get("/", serviceController.getServices);

// create service
router.post("/", serviceController.createService);

module.exports = router;