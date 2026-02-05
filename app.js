const ideas = {
  chaotic: [
    'Filmează un "before/after" de 15 secunde în care transformi un obiect banal într-un "artifact legendar".',
    'Fă un mini-sketch "3 personalități într-o singură zi" și schimbă outfit-ul la fiecare 5 secunde.',
    'Creează un challenge: "spune un lucru random pe care îl faci când nimeni nu te vede" și provoacă 3 prieteni.'
  ],
  happy: [
    'Fă un reel cu "3 motive pentru care azi e o zi bună" + un dans de 5 secunde la final.',
    'Pornește trend-ul "compliment chain": complimentează 5 persoane în comentarii și cere să continue lanțul.',
    'Creează un top "cele mai underrated 3 bucurii mici" cu imagini din viața ta de azi.'
  ],
  romantic: [
    'Scrie un mesaj anonim de apreciere pentru cineva și transformă-l într-un videoclip cinematic.',
    'Fă un clip "red flags vs green flags" în stil POV cu tranziții dramatice.',
    'Lansează un poll story: "iubire la prima vedere sau prietenie care devine iubire?" + argumentul tău.'
  ],
  focused: [
    'Documentează 30 de minute de deep work în 20 secunde, cu timer și rezultat final.',
    'Fă un reel "ce am învățat azi în 3 puncte" cu text rapid pe ecran.',
    'Arată setup-ul tău de productivitate și întreabă comunitatea ce îmbunătățiri ar aduce.'
  ],
  mysterious: [
    'Postează un teaser "ceva mare urmează" cu 3 cadre simbolice și fără context.',
    'Creează un clip "o poveste în 5 secunde" care lasă finalul deschis.',
    'Fă un quiz în story: "ghicește ce înseamnă acest obiect pentru mine" și dezvăluie mâine.'
  ]
};

const moodSelect = document.getElementById('mood');
const generateBtn = document.getElementById('generateBtn');
const completeBtn = document.getElementById('completeBtn');
const result = document.getElementById('result');
const completedEl = document.getElementById('completed');
const bestScoreEl = document.getElementById('bestScore');

let currentScore = 0;

const stats = JSON.parse(localStorage.getItem('viralometer-stats') || '{"completed":0,"bestScore":0}');

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function generateScore(mood) {
  const base = {
    chaotic: 75,
    happy: 72,
    romantic: 70,
    focused: 68,
    mysterious: 74
  }[mood] || 65;

  return Math.min(99, base + Math.floor(Math.random() * 25));
}

function updateStatsUI() {
  completedEl.textContent = String(stats.completed);
  bestScoreEl.textContent = String(stats.bestScore);
}

function renderIdea() {
  const mood = moodSelect.value;
  const idea = pick(ideas[mood]);
  currentScore = generateScore(mood);

  result.innerHTML = `
    <h2>🎯 Provocarea ta virală</h2>
    <p class="challenge">${idea}</p>
    <p class="score">Viral Score: ${currentScore}/99</p>
    <p class="meta">Tip: postează în primele 2 ore după ce finalizezi provocarea pentru engagement mai mare.</p>
  `;

  completeBtn.disabled = false;
}

function completeChallenge() {
  stats.completed += 1;
  if (currentScore > stats.bestScore) {
    stats.bestScore = currentScore;
  }

  localStorage.setItem('viralometer-stats', JSON.stringify(stats));
  updateStatsUI();
  completeBtn.disabled = true;
  completeBtn.textContent = 'Marcat ✅ Hai la următoarea!';

  setTimeout(() => {
    completeBtn.textContent = 'Marchează ca făcut ✅';
  }, 1400);
}

generateBtn.addEventListener('click', renderIdea);
completeBtn.addEventListener('click', completeChallenge);

updateStatsUI();
