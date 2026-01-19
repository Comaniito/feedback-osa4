const express = require("express");
const router = express.Router();
const requireLogin = require("../middleware/requireLogin");

router.get("/", requireLogin, (req, res) => {
  res.send(`
    <nav>
      Kirjautunut: ${req.session.user.email}
      | <a href="/logout">Logout</a>
    </nav>

    <h1>Feedback-Support</h1>
  `);
});

module.exports = router;