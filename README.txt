GAME HUB LOGIN — SCHOOL PROJECT DEMO (V3)

SECURITY
- This is an independent game-inspired demo, not Roblox.
- Use fictional demo usernames and passwords only.
- The password text is never sent to the server or Discord.
- Discord receives the demo username and a note that a password was entered.
- The webhook URL is a secret. Do not share it or put it in public frontend files.
- The .env file is ignored by Git via .gitignore.

IMPORTANT WEBHOOK STEP
The webhook you pasted into chat should be treated as exposed. Delete/regenerate
it in Discord first. Do not reuse the exposed URL.

SETUP
1. Install Node.js.
2. Extract this ZIP.
3. In the project folder, rename ".env.example" to ".env".
   (On Windows, turn on View > Show > File name extensions if needed.)
4. Open .env in Notepad or VS Code.
5. Replace the example text after DISCORD_WEBHOOK_URL= with your NEW webhook URL.
   Keep it on one line, with no quotes, and do not share the .env file.
6. Save .env.
7. Open a terminal in the project folder and run:
      npm install
      npm start
8. Open http://localhost:3000

EDITING THE PAGE
- Open public/index.html in VS Code or Notepad.
- Text such as the title and button labels can be changed directly in the HTML.
- Colors, spacing, fonts, and backgrounds are in the <style> section near the top.
- The Discord notification format is in server.js, inside the "content" array.
- Do not put the webhook URL in public/index.html.

If no .env file/webhook is configured, the demo page still runs but will not send
Discord notifications.
