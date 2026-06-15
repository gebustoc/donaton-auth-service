const express = require("express")
const router = express.Router();
const controller = require("../controllers/authController")

router.post("/login",controller.create_token)
router.post("/validate_token",controller.validate_token)
router.post("/validate_admin",controller.validate_admin)
router.get("/whoami",controller.get_token_user)



module.exports = router;
