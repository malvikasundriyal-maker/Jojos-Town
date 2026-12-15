# JoJo's Town

A Christmas present for Joseph. Open `index.html` to enter the town.

## Putting it on GitHub Pages (free)

1. Sign in at github.com and click **New repository**. Call it something like `jojos-town`.
   Choose **Public** (GitHub Pages is free for public repositories), then click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Unzip `JoJos-Town.zip` on your computer. Inside you'll find the loose files plus five year folders:
   `2022`, `2023`, `2024`, `2025` and `2026` (the photos). Upload in batches, committing after each one:
   - first, all the loose files (index.html, stadium.html, the .js files and so on);
   - then drag in the year folders themselves, one or two at a time (drag the folder, not the photos inside it).
   The year folders must sit on the main page next to index.html, not inside another folder.
4. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**,
   choose branch **main** and folder **/ (root)**, then **Save**.
5. Wait a minute or two. Your link appears at the top of that page, like:
   `https://YOUR-USERNAME.github.io/jojos-town/`
6. Open the link on your own phone first and play through the doors to check it works.
7. Write the link to the NFC tag (for example with the free "NFC Tools" app: Write → Add a record → URL).

## Good to know

- Progress is saved on the phone that plays it (in the browser). Joseph's phone keeps his game;
  another phone starts fresh.
- Up to 7 players per phone. Joseph is the owner; guests get their own coins, look and progress.
- Everyone chooses a 6-digit code when they first play, and enters it each time they open the game.
- Only Joseph can remove players, restart someone or reset the town ("Manage players", then his code).
- Forgot a code? A guest can restart their own game with a new code. If Joseph forgets his,
  the whole town resets for everyone and he starts again with a new code.
- The letters on the library desk only open for Joseph.
- Anyone who has the link can open the site, so the letters and photos are only as private as the link.
- If you change a photo or file later, upload it again with the same name and GitHub updates the site.

## Online (Firebase)

- The game connects to the Firebase project "jojos-town" (settings at the top of net.js).
- Online page: who's online, coins, gifts, nudges, invites, live Ludo / Quiz Night / Who's Most Likely To,
  leaderboards (today, week, month, all time) and head-to-head records. Joseph's controls are at the bottom.
- Anyone can log in on another phone with their name and 6-digit code; their progress follows them.
- If the internet is down the game still works; online features wait until it's back.
