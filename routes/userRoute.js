const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

const checkIfLoggedIn = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect("/user/login");
  } else {
    res.redirect("/home");
  }
};

router.get("/login", userController.getLoginForm);
router.post("/login", userController.loginProcess);
router.get("/register", userController.getRegForm);
router.post("/register", userController.regProcess);
router.get("/home", checkIfLoggedIn, (req, res) => {
  res.render("homepage");
});

router.get("/logout", userController.logout);
module.exports = router;
