# Penjaga Kos Berhantu

![cover](docs/cover.webp)

**[Play on itch.io](https://dragoanza.itch.io/penjaga-kost-berhantu)** | **[Play on my site](https://www.filemon-portofolio.my.id/games/penjaga-kos.html)** | **[Download for Android](https://github.com/filemonmatthew-hub/penjaga-kos-berhantu/raw/main/PenjagaKosBerhantu.apk)** (Android 7+)

A horror-comedy game about guarding an Indonesian boarding house (kos) at night through six CCTV cameras. Check who is really at the gate, spot what changed in each room, and keep the woman in white away from your guard post. The UI is in Indonesian.

- 5 nights that each add a rule, an ending, and an endless mode
- 6 residents and 9 ways an impostor gives itself away: no shadow, wrong room number, a resident who is already inside
- 29 anomalies to find across six cameras
- Realistic scenes with a WebGL CCTV shader: lens distortion, noise, night vision, rain
- Horror score generated in the browser with Web Audio, which tightens as the ghost gets closer
- Online leaderboard for the endless mode: optional Google login, one locked nickname per account (Supabase). Everything else works offline
- Phones (portrait or landscape) and laptops. One HTML file, works offline

Open `index.html` to play. Keyboard: 1 to 6 for cameras, 7 for the window, Space for the light, F to hold the original photo, B for the resident book, H for the phone.

## Leaderboard and login
Playing needs no account. To appear on the online top 20 for the endless mode, players sign in with Google and pick one nickname. Nicknames are unique and locked, and only the best score per account is shown. The same account works in Last Sorter, Kang Parkir Legend, Warung Madura 24 Jam, Awas Ketipu!, Penjaga Kos Berhantu and Bengkel Kenangan.

- Sign-in happens in the browser at [filemon-portofolio.my.id/masuk](https://www.filemon-portofolio.my.id/masuk), so it also works from the Android app. The game never sees the Google session, only its own random key.
- Players can delete their account and scores on that page. What is stored: [privacy page](https://www.filemon-portofolio.my.id/privasi) (Indonesian).
- Built with Supabase Auth and Postgres. Schema and security rules are in `supabase/leaderboard.sql`; the key in the game is a publishable key.

## Build
`python3 build.py` joins `src/` into `index.html`.

Android: `KEYSTORE=/path/key.keystore KEYSTORE_PASS=... android/build.sh`

The base photos of the rooms, residents and ghost were generated with Canva AI; no real people are shown. Variants were made by cutting out and compositing those photos. Fonts: Barlow and Share Tech Mono (OFL).

Built with AI assistance (Claude).
