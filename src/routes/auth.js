const express = require("express")
const router = express.Router();
const controller = require("../controllers/authController")

router.post("/create_token",controller.create_token)
router.post("/validate_token",controller.validate_token)



module.exports = router;
