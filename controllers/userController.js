const User = require("../models/User");
const bcrypt = require("bcrypt");

module.exports.getLoginForm = (req, res) => {
  res.render("login", { fd: {}, error: null });
};

module.exports.loginProcess = async (req, res) => {
  console.log("login here post");
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    console.log(`USER ${user.password}`);
    if (user && bcrypt.compareSync(password, user.password)) {
      //set session user Id, signals that user is logged in
      req.session.userId = user._id;
      return res.redirect("/user/home");
    }
    res.render("login", { fd: req.body, error: "Wrong credentials" });
  } catch (e) {
    console.log(`ERROR HERE ${e}`);
    res.render("login", { fd: req.body, error: e });
  }
};

module.exports.getRegForm = (req, res) => {
  res.render("register", { fd: {}, error: null });
};

module.exports.regProcess = async (req, res) => {
  console.log("here reg proc");
  try {
    const { email, password, course, age, name } = req.body;
    const hpass = bcrypt.hashSync(password, 10);

    const user = new User({ email, password: hpass, course, age, name });
    await user.save();
    console.log(`Registered acc ${user}`);
    res.render("login");
  } catch (e) {
    console.log(`ERROR HERE Reg${e}`);
    res.render("register", { fd: req.body, error: e });
  }
};

module.exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect("/user/login");
};
