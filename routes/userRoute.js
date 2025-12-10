const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

const checkIfLoggedIn = () => {};

router.get("/login", userController.getLoginForm);
router.post("/login", userController.loginProcess);
router.get("/register", userController.getRegForm);
router.post("/register", userController.regProcess);
module.exports = router;
