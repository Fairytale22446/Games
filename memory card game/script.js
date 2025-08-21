function svgLetterDataURI(letter, subtitle=''){
  const svg =
`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0f2027"/>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g font-family="Poppins, Arial" fill="#eaf6ff" text-anchor="middle">
    <text x="200" y="240" font-size="220" font-weight="700">${letter}</text>
    <text x="200" y="320" font-size="32" opacity="0.85">${subtitle}</text>
  </g>
</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/* ========= LEVEL DATA (10 THEMES) ========= */
/* Level 1 — Football (already your idea) */
const L1 = {
  name: "Football Stars",
  pairs: [
    {id:1,img:"https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg",quote:"Your love makes me strong — Cristiano Ronaldo"},
    {id:2,img:"https://upload.wikimedia.org/wikipedia/commons/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg",quote:"Fight to reach your dream — Lionel Messi"},
    {id:3,img:"https://img.goodfon.com/wallpaper/big/a/a8/neymar-jr-psg-neimar-pari-sen-zhermen-futbol.webp",quote:"Believe in your dreams — Neymar Jr."},
    {id:4,img:"https://s.france24.com/media/display/0189a0ac-0013-11f0-a518-005056bf30b7/w:1280/p:16x9/000_37266EL.jpg",quote:"Nothing is impossible — Kylian Mbappé"},
    {id:5,img:"https://static.independent.co.uk/2024/10/03/12/538a4c74fbc4037994a48357a860d7fcY29udGVudHNlYXJjaGFwaSwxNzI4MDM3NTQ4-2.77681458.jpg",quote:"Always believe and never give up — Mohamed Salah"},
    {id:6,img:"https://i.pinimg.com/736x/11/8c/34/118c343e0136b72bfec5a4c057913090.jpg",quote:"I belong to Jesus — Kaká"}
  ]
};

/* Level 2 — Pakistan Founders */
const L2 = {
  name: "Pakistan Founders",
  pairs: [
    {id:1,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyDan9FUKuA8_vxqMSl6IuRlpDERk48nx9MQ&s",quote:"Unity • Faith • Discipline — M.A. Jinnah"},
    {id:2,img:"https://gnnhd.tv/_next/image?url=https%3A%2F%2Fgnnhd.tv%3A8000%2Fmedia%2F135481%2FAllama.jpg&w=3840&q=75ss",quote:"words without power, is mere philosophy — Allama Iqbal"},
    {id:3,img:"https://www.pakpedia.pk/files/Image/jpg/full/0e6585c70eed455fbc20ee349ace8ed3.jpg",quote:"IGNORANCE is the mother of poverty — Sir Syed Ahmad Khan"},
    {id:4,img:"https://www.magtheweekly.com/assets/uploads/updates/2018-08-10/3757_82598_updates.jpg",quote:"GentleMen ! Our soles are not for sales — Liaquat Ali Khan"}
  ]
};

/* Level 3 — Urdu Poets */
const L3 = {
  name: "Urdu Poets",
  pairs: [
    {id:1,img:"https://www.youlinmagazine.com/articles/1672-2.jpg",quote:"Dukh de kar sawaal karte , ho tum bhi ghalib kammal karte ho  — Ghalib"},
    {id:2,img:"https://folkpunjab.org/images/poets/faiz-ahmad-faiz.webp?1695041433",quote:"Aai to yon k jaise hamesha the meherbaan , bhoole to yon k goya kabhi ashna na the — Faiz"},
    {id:3,img:"https://rekhta.pc.cdn.bitgravity.com/Images/Shayar/Round/allama-iqbal.png",quote:"Socho ke badalne se nikala hai naya din , suraj ke chamakne ko sawera nahi kehte — Iqbal"}
  ]
};

/* Level 4 — Scientists */
const L4 = {
  name: "Scientists",
  pairs: [
    {id:1,img:"https://www.rescue.org/sites/default/files/styles/square_1x1_1280px_wide/public/2025-03/Albert%20Einstein-master-pnp-hec-31000-31012a-Edited-3000x2146-232a0f8%20%281%29.jpg?itok=JvY4xIkJ",quote:"E = mc² — Albert Einstein"},
    {id:2,img:"https://cdn.mos.cms.futurecdn.net/3buDqF4oZrEByNRVBgYwmm-1200-80.jpg",quote:"what we know is a drop , what we don't is an ocean — Isaac Newton"},
    {id:3,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFxYY9cx5fRDkWzhTYHNDrd6IycI9g0BtnjA&s",quote:"Nothing in life is to be feared — Marie Curie"},
    {id:4,img:"https://ychef.files.bbci.co.uk/1280x720/p07r17dl.jpg",quote:"Science is the common heritage — Abdus Salam"}
  ]
};

/* Level 5 — World Leaders */
const L5 = {
  name: "World Leaders",
  pairs: [
    {id:1,img:"https://cdn.britannica.com/67/75567-050-4EBBE84D/Nelson-Mandela.jpg",quote:"A winner is Dreamer who Never Gives Up. — Nelson Mandela"},
    {id:2,img:"https://andvijaysays.com/wp-content/uploads/2013/01/mahatma-gandhi.jpg?w=750",quote:"In a Gentle way , you can change the world. — M. K. Gandhi"},
    {id:3,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Tw_KbXQ5vz2yChVKU72ArXbuCbGPSP2bAw&s",quote:"Nothing valuable can be lost by taking time. — A. Lincoln"},
    {id:4,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4aQ-hFjz8xpV4LoSNkjhe_u_duxxeEzoECg&s",quote:"I don't beleive in taking the right decision, I take a decision and make it right — M.A. Jinnah"}
  ]
};

/* Level 6 — Philosophers */
const L6 = {
  name: "Philosophers",
  pairs: [
    {id:1,img:"https://i0.wp.com/literariness.org/wp-content/uploads/2019/04/84469b33a7827daa536dd0056749f83e.jpg?fit=564%2C656&ssl=1",quote:"Those who know, do.Those that understand, teach. — Aristotle"},
    {id:2,img:"https://philosophy.redzambala.com/sites/default/files/field/image/socrates-33.jpg",quote:"It is better to change an opinion than to persist in a wrong one — Socrates"},
    {id:3,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBuK2MavSObcO-ORjzEiWbwz91fexYufZ91w&s",quote:"Appear as you are. Be as you appear — Rumi"},
    {id:4,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStG21xHdzvu-VFmM6EcM-YifaB0QUCzbvayw&sg",quote:"To go beyond is as wrong as to fall short — Confucius"}
  ]
};

/* Level 7 — Tech Legends */
const L7 = {
  name: "Tech Legends",
  pairs: [
    {id:1,img:"https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Bill_Gates_at_the_European_Commission_-_2025_-_P067383-987995_%28cropped%29.jpg/640px-Bill_Gates_at_the_European_Commission_-_2025_-_P067383-987995_%28cropped%29.jpg",quote:"Patience is a key element of success — Bill Gates"},
    {id:2,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpav1iIAD5EfBHc-QxBecROMSg5a8jouIN5Q&s",quote:"I want to put a ding in the universe — Steve Jobs"},
    {id:3,img:"https://upload.wikimedia.org/wikipedia/commons/f/f4/USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg",quote:"I would like to die on Mars - just not on impact. — Elon Musk"},
    {id:4,img:"https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Mark_Zuckerberg_at_the_37th_G8_Summit_in_Deauville_018_v1.jpg/960px-Mark_Zuckerberg_at_the_37th_G8_Summit_in_Deauville_018_v1.jpg",quote:"The biggest risk is not taking any risk — Mark Zuckerberg"}
  ]
};

/* Level 8 — Historical Places (pic ↔ fact) */
const L8 = {
  name: "Historical Places",
  pairs: [
    {id:1,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmy42IdEQduw52yJ7bBW6mYBYrgf-HbP4OIg&s",quote:"Minar-e-Pakistan — Lahore, 1968"},
    {id:2,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQGioP1qpg0z_R5EYz9U3JSqBzjj5nU7cEEg&s",quote:"Eiffel Tower — Paris, 1889"},
    {id:3,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJr2zJ9Pbqxq1FcEx0VkWFKFCTx7aC2jUFwg&s",quote:"Taj Mahal — Agra, 17th century"},
    {id:4,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB9_h47G0-OTZWjgBgK-_hTax3trURQRb70g&s",quote:"Great Pyramid — Giza, c. 2600 BCE"}
  ]
};

/* Level 9 — Inventions (inventor pic ↔ invention) */
const L9 = {
  name: "Inventions",
  pairs: [
    {id:1,img:"https://hips.hearstapps.com/hmg-prod/images/gettyimages-615312634.jpg?crop=1xw:1.0xh;center,top&resize=640:*",quote:"Light bulb — Thomas Edison"},
    {id:2,img:"https://hips.hearstapps.com/hmg-prod/images/-wilbur-and-orville-wright-photo-by--underwood--underwoodcorbiscorbis-via-getty-images.jpg",quote:"Airplane — Wright brothers"},
    {id:3,img:"https://hips.hearstapps.com/hmg-prod/images/a-g-bell.jpg",quote:"Telephone — Alexander G. Bell"},
    {id:4,img:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Alan_Turing_Aged_16.jpg/250px-Alan_Turing_Aged_16.jpg",quote:"Computer pioneer — Alan Turing"}
  ]
};

/* Level 10 — Letters & Alphabets (letter tile ↔ example) */
const L10 = {
  name: "Letters & Alphabets",
  pairs: [
    {id:1,img:svgLetterDataURI("A","English"),quote:"A is for Apple"},
    {id:2,img:svgLetterDataURI("ا","Urdu"),quote:"ا سے انار"},
    {id:3,img:svgLetterDataURI("ب","Urdu"),quote:"ب سے بکری"},
    {id:4,img:svgLetterDataURI("ب","Arabic"),quote:"ب = B sound"},
    {id:5,img:svgLetterDataURI("Z","English"),quote:"Z is for Zebra"},
    {id:6,img:svgLetterDataURI("م","Urdu/Arabic"),quote:"م سے مکتب"}
  ]
};

/* Bundle all levels */
const LEVELS = [L1,L2,L3,L4,L5,L6,L7,L8,L9,L10];

/* ========= core deck helpers ========= */
function buildDeck(pairs){
  const deck = [];
  pairs.forEach(p=>{
    deck.push({ pairId:p.id, type:"img", content:p.img, alt:p.alt || "Photo" });
    deck.push({ pairId:p.id, type:"quote", content:p.quote });
  });
  return shuffle(deck);
}
function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

/* ========= state ========= */
let currentLevel = 0;           // 0..LEVELS.length-1
let deck = [];
let open = [];
let lock = false;
let score = 0;                  // cumulative
let moves = 0;
let matchedPairs = 0;

/* ========= elements ========= */
const board = document.getElementById("board");
const scoreEl = document.getElementById("score");
const movesEl = document.getElementById("moves");
const restartBtn = document.getElementById("restart");
const toast = document.getElementById("toast");
const win = document.getElementById("win");
const finalStats = document.getElementById("finalStats");
const nextBtn = document.getElementById("nextBtn");
const replayAllBtn = document.getElementById("replayAllBtn");
const levelChip = document.getElementById("levelChip");
const themeName = document.getElementById("themeName");
const winTitle = document.getElementById("winTitle");

restartBtn.addEventListener("click", restartLevel);
nextBtn.addEventListener("click", nextLevel);
replayAllBtn.addEventListener("click", playFromStart);

/* ========= init ========= */
startLevel(currentLevel);

function startLevel(idx){
  const L = LEVELS[idx];
  moves = 0; matchedPairs = 0; lock = false; open = [];
  updateHUD();
  win.classList.remove("show");
  levelChip.textContent = `Level ${idx+1}/${LEVELS.length}`;
  themeName.textContent = L.name;
  deck = buildDeck(L.pairs);
  renderBoard(deck);
}

function restartLevel(){
  startLevel(currentLevel);
}

function nextLevel(){
  if(currentLevel < LEVELS.length - 1){
    currentLevel++;
    startLevel(currentLevel);
  } else {
    // finished all levels
    win.classList.remove("show");
    alert(`🏆 You finished all ${LEVELS.length} levels!\nFinal Score: ${score}`);
    playFromStart();
  }
}

function playFromStart(){
  currentLevel = 0;
  score = 0;
  startLevel(currentLevel);
}

function updateHUD(){
  scoreEl.textContent = `Score: ${score}`;
  movesEl.textContent = `Moves: ${moves}`;
}

function renderBoard(deck){
  board.innerHTML = "";
  deck.forEach((card,i)=>{
    const el = createCardElement(card, i);
    board.appendChild(el);
  });
}

function createCardElement(data, idx){
  const card = document.createElement("button");
  card.className = "card";
  card.setAttribute("aria-label","Memory card");
  card.setAttribute("data-idx", idx);

  const inner = document.createElement("div");
  inner.className = "card-inner";

  const back = document.createElement("div");
  back.className = "face back";
  back.innerHTML = "★";

  const front = document.createElement("div");
  front.className = "face front";

  if(data.type === "img"){
    const img = document.createElement("img");
    img.src = data.content;
    img.alt = data.alt || "Card Image";
    img.onerror = () => { front.innerHTML = `<div class="quote">[Image unavailable]</div>`; };
    front.appendChild(img);
    const hint = document.createElement("div");
    hint.className = "hint"; hint.textContent = "Photo";
    front.appendChild(hint);
  } else {
    const q = document.createElement("div");
    q.className = "quote"; q.textContent = `“${data.content}”`;
    front.appendChild(q);
    const hint = document.createElement("div");
    hint.className = "hint"; hint.textContent = "Quote";
    front.appendChild(hint);
  }

  inner.appendChild(back); inner.appendChild(front);
  card.appendChild(inner);

  card._data = data;
  card.addEventListener("click", ()=> handleFlip(card));
  card.addEventListener("keyup",(e)=>{ if(e.key==="Enter"||e.key===" "){ handleFlip(card); } });

  return card;
}

/* ========= game logic ========= */
function handleFlip(cardEl){
  if(lock) return;
  if(cardEl.classList.contains("is-flipped")) return;
  if(cardEl.classList.contains("is-matched")) return;

  cardEl.classList.add("is-flipped","pulse");
  setTimeout(()=>cardEl.classList.remove("pulse"), 250);

  open.push({ el: cardEl, data: cardEl._data });

  if(open.length === 2){
    lock = true;
    moves++; updateHUD();

    const [a,b] = open;
    const isPair = a.data.pairId === b.data.pairId && a.data.type !== b.data.type;

    if(isPair){
      score += 10; matchedPairs++;
      a.el.classList.add("is-matched");
      b.el.classList.add("is-matched");
      open = [];
      lock = false;

      if(matchedPairs === LEVELS[currentLevel].pairs.length){
        // Level complete
        setTimeout(()=>{
          const last = currentLevel === LEVELS.length-1;
          winTitle.textContent = last ? "🏆 All Levels Complete!" : "🎉 Level Complete!";
          finalStats.textContent = `Theme: ${LEVELS[currentLevel].name} • Score: ${score} • Moves: ${moves}`;
          nextBtn.textContent = last ? "Play From Level 1" : "Next Level";
          // if last level, next goes to start
          if(last){
            nextBtn.onclick = playFromStart;
          }else{
            nextBtn.onclick = nextLevel;
          }
          win.classList.add("show");
        }, 400);
      }
    } else {
      showToast("Not a match — try again!");
      setTimeout(()=>{
        a.el.classList.remove("is-flipped");
        b.el.classList.remove("is-flipped");
        open = [];
        lock = false;
      }, 900);
    }
  }
}

/* ========= tiny helpers ========= */
let toastTimer;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toast.classList.remove("show"), 900);
}