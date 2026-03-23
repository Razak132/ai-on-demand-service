const express = require("express");
const router = express.Router();

const controller = require("../controllers/requestController");


router.post("/create",controller.createRequest);

router.get("/all",controller.getRequests);
router.get("/user/:user",controller.getUserRequests);
router.put("/accept/:id",controller.acceptRequest);
router.put("/location/:id", controller.updateMechanicLocation);

module.exports = router;
