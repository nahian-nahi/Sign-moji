/* ════════════════════════════════════════
   SIGNMOJI v2 — Fast gesture detection
   Key fix: rolling vote buffer (3 frames)
   instead of 6-frame same-sign streak.
   Result: ~instant response, no lag.
   ════════════════════════════════════════ */

// ══════════════════════════════════════
// SIGN → EMOJI MAP
// ══════════════════════════════════════
const SIGNS = [
  { name: "👋 Wave",        emoji: "👋",  test: isOpenHand   },
  { name: "✊ Fist",        emoji: "✊",  test: isFist        },
  { name: "👍 Thumbs Up",   emoji: "👍",  test: isThumbsUp   },
  { name: "👎 Thumbs Down", emoji: "👎",  test: isThumbsDown },
  { name: "✌️ Peace",       emoji: "✌️", test: isPeace       },
  { name: "👌 OK",          emoji: "👌",  test: isOK          },
  { name: "☝️ Point Up",   emoji: "☝️", test: isPointUp     },
  { name: "🤘 Rock On",     emoji: "🤘",  test: isRockOn      },
  { name: "🤙 Call Me",     emoji: "🤙",  test: isCallMe      },
  { name: "🖖 Vulcan",      emoji: "🖖",  test: isVulcan      },
  { name: "🤟 ILY",         emoji: "🤟",  test: isILY         },
  { name: "🤞 Crossed",     emoji: "🤞",  test: isCrossed     },
  { name: "🤏 Pinch",       emoji: "🤏",  test: isPinch       },
  { name: "🖕 Middle",      emoji: "🖕",  test: isMiddle      },
];

// ══════════════════════════════════════
// PIXEL ART BG (entrance)
// ══════════════════════════════════════
(function pixelBg() {
  const canvas = document.getElementById("pixel-bg");
  const ctx = canvas.getContext("2d");

  const STAR = [[0,0,1,0,0],[0,1,1,1,0],[1,1,2,1,1],[0,1,1,1,0],[0,0,1,0,0]];
  const HEART= [[0,3,0,3,0],[3,3,3,3,3],[3,3,3,3,3],[0,3,3,3,0],[0,0,3,0,0]];
  const DIAM = [[0,0,2,0,0],[0,2,1,2,0],[2,1,2,1,2],[0,2,1,2,0],[0,0,2,0,0]];
  const PLUS = [[0,0,4,0,0],[0,0,4,0,0],[4,4,4,4,4],[0,0,4,0,0],[0,0,4,0,0]];
  const MOON = [[0,0,1,1,0],[0,1,1,0,0],[0,1,1,0,0],[0,1,1,0,0],[0,0,1,1,0]];

  const SPRITES = [STAR, HEART, DIAM, PLUS, MOON];
  const PALS = [
    [null,"#f472b6","#db2777",null,null],
    [null,null,null,"#c084fc",null],
    [null,null,"#a855f7","#f472b6",null],
    [null,null,null,null,"#fbcfe8"],
    [null,"#e9d5ff",null,null,null],
  ];

  let sprites=[], t=0;

  function resize(){
    canvas.width  = Math.ceil(window.innerWidth/6);
    canvas.height = Math.ceil(window.innerHeight/6);
    buildSprites();
  }
  function buildSprites(){
    sprites=[];
    const n = Math.floor(canvas.width*canvas.height/250);
    for(let i=0;i<n;i++){
      const si=Math.floor(Math.random()*SPRITES.length);
      sprites.push({
        x:Math.random()*(canvas.width-6),
        y:Math.random()*(canvas.height-6),
        si, alpha:0.25+Math.random()*0.75,
        phase:Math.random()*Math.PI*2,
        spd:0.4+Math.random()*1.5
      });
    }
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    t+=0.018;
    for(const s of sprites){
      const a=s.alpha*(0.4+0.6*Math.sin(t*s.spd+s.phase));
      const g=SPRITES[s.si], p=PALS[s.si];
      for(let r=0;r<g.length;r++) for(let c=0;c<g[r].length;c++){
        const v=g[r][c]; if(!v||!p[v]) continue;
        ctx.fillStyle=p[v]; ctx.globalAlpha=a;
        ctx.fillRect(s.x+c,s.y+r,1,1);
      }
    }
    ctx.globalAlpha=1;
  }
  resize();
  window.addEventListener("resize",resize);
  (function loop(){ draw(); requestAnimationFrame(loop); })();
})();

// ══════════════════════════════════════
// FLOATING DECO EMOJIS (entrance)
// ══════════════════════════════════════
(function decoEmojis(){
  const container = document.getElementById("deco-emojis");
  const POOL = ["✌️","👋","🤘","🤙","✊","👌","🖖","🤟","☝️","🤞","💜","💗","✨","💫","⭐"];
  for(let i=0;i<14;i++){
    const el = document.createElement("span");
    el.className = "deco-e";
    el.textContent = POOL[i % POOL.length];
    el.style.left = (Math.random()*100) + "vw";
    el.style.animationDuration = (8+Math.random()*12)+"s";
    el.style.animationDelay    = (Math.random()*10)+"s";
    el.style.fontSize          = (16+Math.random()*18)+"px";
    container.appendChild(el);
  }
})();

// ══════════════════════════════════════
// PIXEL HAND SPRITE (entrance)
// ══════════════════════════════════════
(function pixelHand(){
  const el = document.getElementById("pixel-hand");
  // 18×20 pixel hand grid (0=transparent, 1=pink, 2=purple)
  const G = [
    "000001100000000000",
    "000001100000000000",
    "000011110000000000",
    "000011111100000000",
    "000111111110110000",
    "001111111111111000",
    "001111111111111000",
    "001111111111111000",
    "011111111111111100",
    "011111111111111100",
    "011111111111111100",
    "001111111111111000",
    "001111111111111000",
    "000111111111110000",
    "000011111111100000",
    "000011111111100000",
    "000001111111000000",
    "000000111110000000",
    "000000011100000000",
    "000000001000000000",
  ];
  const SZ=5, W=18, H=20;
  const cv=document.createElement("canvas");
  cv.width=W*SZ; cv.height=H*SZ;
  cv.style.imageRendering="pixelated";
  cv.style.width="90px"; cv.style.height="100px";
  const cx=cv.getContext("2d");
  const grad=cx.createLinearGradient(0,0,W*SZ,H*SZ);
  grad.addColorStop(0,"#f472b6");
  grad.addColorStop(0.5,"#c084fc");
  grad.addColorStop(1,"#7c3aed");
  G.forEach((row,r)=>[...row].forEach((p,c)=>{
    if(p==="0") return;
    cx.fillStyle=grad;
    cx.fillRect(c*SZ,r*SZ,SZ,SZ);
    // highlight pixel
    cx.fillStyle="rgba(255,255,255,0.25)";
    cx.fillRect(c*SZ,r*SZ,2,2);
  }));
  el.appendChild(cv);
})();

// ══════════════════════════════════════
// BUILD LEGEND
// ══════════════════════════════════════
const legendGrid = document.getElementById("legend-grid");
SIGNS.forEach(s=>{
  const d=document.createElement("div");
  d.className="legend-item";
  d.dataset.name=s.name;
  d.innerHTML=`<div class="li-emoji">${s.emoji}</div><div class="li-name">${s.name.replace(/^\S+\s/,"")}</div>`;
  legendGrid.appendChild(d);
});

// ══════════════════════════════════════
// SCREEN TRANSITIONS
// ══════════════════════════════════════
const entranceScreen = document.getElementById("entrance-screen");
const appScreen      = document.getElementById("app-screen");

document.getElementById("start-btn").addEventListener("click",()=>{
  entranceScreen.classList.add("fade-out");
  setTimeout(()=>{
    entranceScreen.classList.add("hidden");
    appScreen.classList.remove("hidden");
    appScreen.classList.add("fade-in");
    initCamera();
  },450);
});

document.getElementById("back-btn").addEventListener("click",()=>{
  stopCamera();
  appScreen.classList.add("hidden");
  entranceScreen.classList.remove("hidden","fade-out");
});

// ══════════════════════════════════════
// CAMERA + MEDIAPIPE
// ══════════════════════════════════════
let cameraStream=null;
const video   = document.getElementById("video");
const overlay = document.getElementById("overlay");
const octx    = overlay.getContext("2d");

const statusDot  = document.getElementById("status-dot");
const statusText = document.getElementById("status-text");
const signLabel  = document.getElementById("sign-label");
const emojiDisp  = document.getElementById("emoji-display");
const emojiTrail = document.getElementById("emoji-trail");
const confFill   = document.getElementById("conf-fill");

// ── Fast detection state ──
// Rolling vote buffer: last N frames' results
// Majority vote → instant, jitter-free updates
const VOTE_BUF = 3;          // look back 3 frames
const CONFIRM  = 2;          // need ≥2 votes to confirm
let voteBuffer = [];          // circular buffer of sign names
let shownEmoji = "🤚";
let shownSign  = null;
let noHandFrames = 0;
const NO_HAND_RESET = 8;     // frames before clearing emoji

const trail = [];
const MAX_TRAIL = 16;

function setStatus(txt, state="loading"){
  statusText.textContent=txt;
  statusDot.className="status-dot"+(state==="active"?" active":state==="error"?" error":"");
}

function showSign(sign, confidence=1){
  confFill.style.width=(confidence*100)+"%";

  if(!sign){
    signLabel.textContent="Waiting for hand…";
    return;
  }

  signLabel.textContent=sign.name;

  if(sign.emoji!==shownEmoji){
    shownEmoji=sign.emoji;
    emojiDisp.textContent=sign.emoji;
    // re-trigger pop animation
    emojiDisp.classList.remove("pop");
    void emojiDisp.offsetWidth;
    emojiDisp.classList.add("pop");

    // trail
    trail.push(sign.emoji);
    if(trail.length>MAX_TRAIL) trail.shift();
    emojiTrail.innerHTML=trail.map(e=>`<span class="trail-emoji">${e}</span>`).join("");

    // legend highlight
    document.querySelectorAll(".legend-item").forEach(el=>{
      el.classList.toggle("active", el.dataset.name===sign.name);
    });
  }
}

function stopCamera(){
  if(cameraStream){ cameraStream.getTracks().forEach(t=>t.stop()); cameraStream=null; }
}

function initCamera(){
  setStatus("Requesting camera…");

  const hands=new Hands({locateFile:f=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${f}`});
  hands.setOptions({
    maxNumHands:1,
    modelComplexity:0,          // 0 = faster, good enough
    minDetectionConfidence:0.6,
    minTrackingConfidence:0.5,
  });
  hands.onResults(onResults);

  navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:640,height:480}})
    .then(stream=>{
      cameraStream=stream;
      video.srcObject=stream;
      video.play();
      setStatus("Loading model…");

      const cam=new Camera(video,{
        onFrame:async()=>{
          overlay.width =video.videoWidth ||640;
          overlay.height=video.videoHeight||480;
          await hands.send({image:video});
        },
        width:640,height:480,
      });
      cam.start().then(()=>setStatus("Ready! Show your hand ✋","active"));
    })
    .catch(err=>{ setStatus("Camera blocked — check permissions","error"); console.error(err); });
}

// ══════════════════════════════════════
// RESULT HANDLER — rolling vote
// ══════════════════════════════════════
function onResults(results){
  octx.clearRect(0,0,overlay.width,overlay.height);

  if(!results.multiHandLandmarks?.length){
    noHandFrames++;
    voteBuffer=[];
    if(noHandFrames>=NO_HAND_RESET){
      shownSign=null;
      showSign(null,0);
    }
    return;
  }

  noHandFrames=0;
  const lm=results.multiHandLandmarks[0];

  // Draw skeleton with custom colors
  drawConnectors(octx,lm,HAND_CONNECTIONS,{color:"rgba(192,132,252,0.7)",lineWidth:2});
  drawLandmarks(octx,lm,{color:"#f472b6",fillColor:"rgba(249,168,212,0.4)",radius:3,lineWidth:1});

  // Detect
  const detected=SIGNS.find(s=>s.test(lm))||null;
  const name=detected?.name||null;

  // Push to vote buffer
  voteBuffer.push(name);
  if(voteBuffer.length>VOTE_BUF) voteBuffer.shift();

  // Count votes
  const votes={};
  for(const v of voteBuffer) votes[v]=(votes[v]||0)+1;

  // Find winner with most votes ≥ CONFIRM
  let winner=null, best=0;
  for(const [n,cnt] of Object.entries(votes)){
    if(cnt>best && cnt>=CONFIRM && n!=="null"){
      best=cnt; winner=n;
    }
  }

  const winSign = winner ? SIGNS.find(s=>s.name===winner) : null;
  const confidence = best/VOTE_BUF;
  showSign(winSign, winSign?confidence:0);
}

// ══════════════════════════════════════
// GESTURE CLASSIFIERS
// lm = 21 landmarks [{x,y,z}]
// ══════════════════════════════════════

function dist(a,b){ return Math.hypot(a.x-b.x, a.y-b.y); }

function fingers(lm){
  // thumb: compare tip x vs knuckle x (mirrored video)
  const thumbUp = lm[4].x < lm[3].x;
  return [
    thumbUp,
    lm[8].y  < lm[6].y,   // index
    lm[12].y < lm[10].y,  // middle
    lm[16].y < lm[14].y,  // ring
    lm[20].y < lm[18].y,  // pinky
  ];
}

function isOpenHand(lm){ return fingers(lm).every(Boolean); }

function isFist(lm){
  const f=fingers(lm);
  return !f[1]&&!f[2]&&!f[3]&&!f[4];
}

function isThumbsUp(lm){
  const f=fingers(lm);
  return f[0]&&!f[1]&&!f[2]&&!f[3]&&!f[4]&&lm[4].y<lm[5].y;
}

function isThumbsDown(lm){
  const f=fingers(lm);
  return f[0]&&!f[1]&&!f[2]&&!f[3]&&!f[4]&&lm[4].y>lm[5].y;
}

function isPeace(lm){
  const f=fingers(lm);
  return f[1]&&f[2]&&!f[3]&&!f[4];
}

function isCallMe(lm){
  const f=fingers(lm);
  return f[0]&&!f[1]&&!f[2]&&!f[3]&&f[4];
}

function isRockOn(lm){
  const f=fingers(lm);
  return !f[0]&&f[1]&&!f[2]&&!f[3]&&f[4];
}

function isMiddle(lm){
  const f=fingers(lm);
  return !f[1]&&f[2]&&!f[3]&&!f[4];
}

function isVulcan(lm){
  const f=fingers(lm);
  if(!f[1]||!f[2]||!f[3]||!f[4]) return false;
  const im=dist(lm[8],lm[12]);
  const rp=dist(lm[16],lm[20]);
  const mr=dist(lm[12],lm[16]);
  return mr>im*1.25 && mr>rp*1.25;
}

function isOK(lm){
  const f=fingers(lm);
  return dist(lm[4],lm[8])<0.08 && f[2]&&f[3]&&f[4];
}

function isCrossed(lm){
  const f=fingers(lm);
  if(!f[1]||!f[2]||f[3]||f[4]) return false;
  return dist(lm[8],lm[12])<0.06;
}

function isILY(lm){
  const f=fingers(lm);
  return f[0]&&f[1]&&!f[2]&&!f[3]&&f[4];
}

function isPointUp(lm){
  const f=fingers(lm);
  return !f[0]&&f[1]&&!f[2]&&!f[3]&&!f[4];
}

function isPinch(lm){
  const f=fingers(lm);
  return dist(lm[4],lm[8])<0.065&&!f[2]&&!f[3]&&!f[4];
}
