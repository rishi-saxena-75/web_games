/* -------------------------------------------------
   Gamezop Games List
------------------------------------------------- */
const GAMES = [
  { id: 'PRbBrRtjr',      title: 'Main Game',               desc: 'Your original featured game!' },
  { id: 'SyXuN7W1F',      title: 'Rocket Man',              desc: 'Fly as far as you can in this endless runner.' },
  { id: 'H1eGU64XRg',     title: 'High or Low',             desc: 'Guess if the next card is higher or lower.' },
  { id: 'H15Qk3pQ5CH',    title: 'Hoopball Legends',        desc: 'Basketball action with legendary players.' },
  { id: 'SJgx126Qc0H',    title: 'Sudoku Classic',          desc: 'Fill the 9×9 grid – classic logic puzzle.' },
  { id: 'H13-Z8sQILx',    title: 'Blackjack 21 Pro',        desc: 'Beat the dealer and get as close to 21.' },
  { id: 'SyjAFr-dE',      title: 'Jom Jom Jump',            desc: 'Jump, eat apples, avoid obstacles.' },
  { id: 'SJRX12TXcRH',    title: 'Ludo Dash',               desc: 'Fast-paced Ludo with rapid twists.' },
  { id: 'ryTknTX5AS',     title: 'Snake King',              desc: 'Control territory, outsmart rival snakes.' },
  { id: 'BJAqNMC7T',      title: 'Alfy Adventure',          desc: 'Help Alfy collect stars in a magical world.' },
  { id: 'rJ57aMJDcJm',    title: 'Go Chicken Go',           desc: 'Guide the chicken across the road safely.' },
  { id: 'hfPOimYqY',      title: 'Merge Mania',             desc: 'Merge items to create bigger ones.' },
  { id: 'B1H5NfCXa',      title: 'Homerun Hit',             desc: 'Swing for the fences in baseball action.' },
  { id: 'SkhljT2fdgb',    title: 'Ludo With Friends',       desc: 'Play with your friends or with thousands of other players online.'}
];

/* -------------------------------------------------
   DOM Elements
------------------------------------------------- */
const grid       = document.getElementById('gamesGrid');
const searchInp  = document.getElementById('searchInput');
const html       = document.documentElement;
const themeBtn   = document.getElementById('themeToggle');
const moonIcon   = 'moon';
const sunIcon    = 'sun';
const popup      = document.getElementById('emailPopup');
const closePopup = document.getElementById('closePopup');
const subscribeBtn = document.getElementById('subscribeBtn');
const emailInput = document.getElementById('emailInput');

/* -------------------------------------------------
   Render Cards + Inline Ads
------------------------------------------------- */
function render(games) {
  grid.innerHTML = '';
  let cardCount = 0;

  games.forEach((g, i) => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
      <div class="game-preview">
        <img src="https://static.gamezop.com/${g.id}/cover.jpg"
             alt="${g.title}"
             onerror="this.src='https://via.placeholder.com/350x180/4361ee/ffffff?text=${encodeURIComponent(g.title)}'">
      </div>
      <div class="game-info">
        <div class="game-title">${g.title}</div>
        <div class="game-desc">${g.desc}</div>
        <button class="play-btn">Play Now</button>
      </div>
    `;
    card.querySelector('.play-btn').onclick = () => openGame(g.id);
    grid.appendChild(card);
    cardCount++;

    // Insert Ad every 3 cards
    if (cardCount % 3 === 0 && cardCount < games.length) {
      const ad = document.createElement('div');
      ad.className = 'ad-inline';
      ad.style = 'text-align:center; margin:20px 0;';
      ad.innerHTML = `
        <ins class="adsbygoogle"
             style="display:block"
             data-ad-client="ca-pub-XXXXXX"
             data-ad-slot="XXXXXX"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
      `;
      grid.appendChild(ad);
      (adsbygoogle = window.adsbygoogle || []).push({});
    }
  });
}

/* -------------------------------------------------
   Open Game in NEW TAB + Inject Back Button
------------------------------------------------- */
function openGame(id) {
  const gameUrl = `https://zv1y2i8p.play.gamezop.com/g/${id}`;
  window.open(gameUrl, '_blank', 'noopener,noreferrer');
  
  showReturnMessage();
  injectBackButton();
}

function showReturnMessage() {
  if (document.getElementById('returnMsg')) return;
  const msg = document.createElement('div');
  msg.id = 'returnMsg';
  msg.style = 'position:fixed; top:20px; left:50%; transform:translateX(-50%); background:#4361ee; color:white; padding:15px 25px; border-radius:12px; box-shadow:0 8px 20px rgba(0,0,0,0.3); z-index:9999; text-align:center; max-width:90%; font-family:Arial; font-size:14px;';
  msg.innerHTML = `
    Game opened in new tab!<br>
    <strong>Come back for 100+ more games!</strong>
    <div style="margin:10px 0; background:#fff; height:70px; border-radius:8px; display:flex; align-items:center; justify-content:center; color:#666; font-size:12px;">
      <em>Your Ad Here</em>
    </div>
  `;
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 8000);
}

function injectBackButton() {
  setTimeout(() => {
    try {
      const script = document.createElement('script');
      script.textContent = `
        (function() {
          if (document.getElementById('backToGamesBtn')) return;
          const btn = document.createElement('a');
          btn.id = 'backToGamesBtn';
          btn.href = window.location.origin;
          btn.target = '_top';
          btn.innerHTML = 'Back to Games';
          btn.style = 'position:fixed; bottom:20px; left:20px; background:#4361ee; color:white; padding:12px 20px; border-radius:50px; font-weight:bold; text-decoration:none; box-shadow:0 4px 12px rgba(0,0,0,0.3); z-index:999999; font-family:Arial; font-size:14px;';
          document.body.appendChild(btn);
        })();
      `;
      (document.head || document.documentElement).appendChild(script);
    } catch(e) {}
  }, 2000);
}

/* -------------------------------------------------
   Search
------------------------------------------------- */
searchInp.oninput = () => {
  const term = searchInp.value.trim().toLowerCase();
  const filtered = GAMES.filter(g =>
    g.title.toLowerCase().includes(term) ||
    g.desc.toLowerCase().includes(term)
  );
  render(filtered);
};

/* -------------------------------------------------
   Theme Toggle
------------------------------------------------- */
function setTheme(theme) {
  html.dataset.theme = theme;
  localStorage.setItem('gz-theme', theme);
  const icon = theme === 'dark' ? sunIcon : moonIcon;
  themeBtn.innerHTML = `<i data-feather="${icon}"></i>`;
  feather.replace();
}
const saved = localStorage.getItem('gz-theme');
if (saved) setTheme(saved);
else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');
themeBtn.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
});

/* -------------------------------------------------
   Email Popup (Show after 3rd game)
------------------------------------------------- */
let gameCount = 0;
const originalOpenGame = openGame;
openGame = function(id) {
  gameCount++;
  originalOpenGame(id);
  if (gameCount === 3 && !localStorage.getItem('subscribed')) {
    setTimeout(() => popup.style.display = 'flex', 1000);
  }
};
closePopup.onclick = () => popup.style.display = 'none';
subscribeBtn.onclick = () => {
  if (emailInput.value.includes('@')) {
    localStorage.setItem('subscribed', 'true');
    popup.style.display = 'none';
  }
};

/* -------------------------------------------------
   Init
------------------------------------------------- */
feather.replace();
render(GAMES);