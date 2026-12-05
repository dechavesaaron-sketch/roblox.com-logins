require("dotenv").config();

const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/demo-login", async (req, res) => {
  const username = String(req.body?.username || "").trim();
  const passwordEntered = req.body?.passwordEntered === true;

  if (!username || username.length > 40 || !passwordEntered) {
    return res.status(400).json({ error: "Please enter demo details." });
  }

  // Password contents are never accepted, stored, logged, or forwarded.
  if (DISCORD_WEBHOOK_URL) {
    try {
      const response = await fetch(DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: [
            "**New school login-demo submission**",
            `Demo username: ${username.replace(/[\r\n]/g, " ")}`,
            "Password: entered (value not collected)",
            "Status: Log In button clicked"
          ].join("\n")
        })
      });

      if (!response.ok) {
        return res.status(502).json({ error: "Discord notification could not be sent." });
      }
    } catch {
      return res.status(502).json({ error: "Discord notification could not be sent." });
    }
  }

  res.json({
    ok: true,
    message: DISCORD_WEBHOOK_URL
      ? "Demo notification sent to Discord. Password was not collected."
      : "Demo login worked. Add a private Discord webhook in .env to enable notifications."
  });
});

app.listen(PORT, () => console.log(`School login demo: http://localhost:${PORT}`));
