const express = require("express");
const router = express.Router();
const users = require("../users");

router.get("/login", (req, res) => {
  res.send(`
    <h2>Login</h2>
    <form method="POST">
      <input name="identifier" placeholder="ID tai sähköposti" />
      <button>Login</button>
    </form>
  `);
});

router.post("/login", (req, res) => {
  const { identifier } = req.body;

  // Etsi käyttäjä id:n tai sähköpostin perusteella
  const user = users.find(
    u => u.id == identifier || u.email === identifier
  );

  if (!user || user.role !== "admin") {
    return res.send("Pääsy estetty"); 
  }

  req.session.user = user;

  res.redirect("/");
});

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

module.exports = router;