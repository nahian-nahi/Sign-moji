# ✨ SignMoji — Hand Sign → Emoji Webapp

Show your hand to the camera and watch your sign turn into an emoji!

## 🚀 How to Run

You need a simple local server (camera requires HTTPS or localhost).

### Option A — Python (easiest, no install needed)
```bash
cd sign-emoji
python3 -m http.server 8080
```
Then open: **http://localhost:8080**

### Option B — Node.js / npx
```bash
cd sign-emoji
npx serve .
```
Then open the URL it shows (usually http://localhost:3000)

### Option C — VS Code Live Server
- Install the "Live Server" extension
- Right-click `index.html` → Open with Live Server

---

## 🖐 Signs Supported

| Gesture        | Emoji |
|----------------|-------|
| Open hand      | 👋   |
| Fist           | ✊   |
| Thumbs up      | 👍   |
| Thumbs down    | 👎   |
| Peace / V      | ✌️  |
| OK             | 👌   |
| Point up       | ☝️  |
| Rock on        | 🤘   |
| Call me        | 🤙   |
| Vulcan salute  | 🖖   |
| I Love You     | 🤟   |
| Middle finger  | 🖕   |
| Crossed fingers| 🤞   |
| Pinch          | 🤏   |

## 📁 Files
```
sign-emoji/
├── index.html   — main page
├── style.css    — pink/purple pixel theme
├── app.js       — hand detection + gesture logic
└── README.md    — this file
```

## 🔧 Requirements
- A modern browser (Chrome recommended)
- Webcam access
- Internet connection (to load MediaPipe from CDN)

---
Made with 💜 MediaPipe Hands
