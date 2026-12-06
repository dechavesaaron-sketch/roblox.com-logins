require("dotenv").config();

const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/demo-login", async (req, res) => {
  const demoSubmitted = req.body?.demoSubmitted === true;
  const usernameEntered = req.body?.usernameEntered === true;
  const passwordEntered = req.body?.passwordEntered === true;
  const action = req.body?.action === "Log In button clicked"
    ? "Log In button clicked"
    : "Demo form submitted";

  if (!demoSubmitted) {
    return res.status(400).json({ error: "Please submit the school demo form." });
  }

  // Never accept, log, store, or forward any username/password values.
  if (DISCORD_WEBHOOK_URL) {
    try {
      const response = await fetch(DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: [
            "**New school login-demo submission**",
            "Demo username: entered (value not collected)",
            `Password: ${passwordEntered ? "entered (value not collected)" : "not entered"}`,
            `Status: ${action}`
          ].join("\n")
        })
      });

      if (!response.ok) {
        return res.status(502).json({ error: "Demo notification could not be sent." });
      }
    } catch {
      return res.status(502).json({ error: "Demo notification could not be sent." });
    }
  }

  res.json({
    ok: true,
    message: DISCORD_WEBHOOK_URL
      ? "Demo event sent to Discord. No login details were collected."
      : "Demo completed. No login details were collected."
  });
});

app.listen(PORT, () => console.log("School login demo running on port " + PORT));