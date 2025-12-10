const express = require("express");
const app = express();
const connectDb = require("./config/db");
const userRoute = require("./routes/userRoute");
const session = require("express-session");

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: true,
  })
);

connectDb();

app.use("/user", userRoute);

//route catcher
app.use((req, res) => {
  res.render("404");
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
