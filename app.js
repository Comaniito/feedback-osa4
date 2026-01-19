const express = require("express");
const session = require("express-session");

const authRoutes = require("./routes/auth");
const feedbackRoutes = require("./routes/feedback");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: "feedback-secret",
    resave: false,
    saveUninitialized: false
  })
);

app.use(authRoutes);
app.use(feedbackRoutes);

app.listen(3000, () =>
  console.log("http://localhost:3000")
);