// FluentPulse - Grey + Real Photos + STORAGE - 11 categories x 10 = 110 tasks
const raw = {
  "Daily Life": [
    ["Describe your morning routine","Talk for 1 minute about what you do every morning.","B1"],
    ["Describe your favourite food","What is it? Who cooks it best? When do you eat it?","A2"],
    ["Introduce yourself","Name, where you are from, what you do, one hobby.","A1"],
    ["Describe your best friend","Who? What does he look like? What do you do together?","A2"],
    ["Describe your evening routine","What do you do after work / college? How do you relax?","B1"],
    ["Describe your weekend","What did you do last weekend? What will you do next weekend?","B1"],
    ["Describe your house","How many rooms? Which is your favourite? Why?","A2"],
    ["Talk about your daily commute","How do you travel? How long? What do you do on the way?","B1"],
    ["Describe a healthy habit","What habit? Why is it good? How did you start it?","B2"],
    ["Describe your favourite shop","Where is it? What do you buy there? Why do you like it?","A2"]
  ],
  "IELTS Part 1": [
    ["Talk about your hometown","Where is it? What do you like most? Would you live there in future?","B1"],
    ["Talk about music you like","What kind? When do you listen? Has taste changed?","A2"],
    ["Talk about your job / study","What do you do? Do you enjoy it? Why?","B1"],
    ["Talk about your free time","What do you do in free time? Who with?","A2"],
    ["Talk about weather in your city","What is weather like? Favourite season? Why?","A2"],
    ["Talk about food you like","What food? Who cooks? How often?","B1"],
    ["Talk about your family","How many? Who are you closest to? Why?","A1"],
    ["Talk about reading","Do you read? What kind of books? Last book?","B1"],
    ["Talk about sport","Do you play? What sport? How often?","A2"],
    ["Talk about technology","What tech do you use daily? Phone or laptop?","B2"]
  ],
  "IELTS Part 2": [
    ["Describe a person you admire","Who? How do you know? Why admire? Speak 2 min.","B2"],
    ["Describe a book that changed you","What book? When read? What learned?","B2"],
    ["Describe a memorable trip","Where? Who with? What happened?","B1"],
    ["Describe a gift you received","What? From whom? Why special?","B1"],
    ["Describe a place you want to visit","Where? Why? Who with?","B1"],
    ["Describe a skill you want to learn","What skill? Why? How will you learn?","B2"],
    ["Describe a childhood memory","When? Who was there? Why remember?","B1"],
    ["Describe a movie you loved","What movie? Story? Why loved?","B1"],
    ["Describe a teacher you liked","Who? What subject? Why liked?","B2"],
    ["Describe a difficult challenge","What? How did you overcome? What learned?","C1"]
  ],
  "IELTS Part 3": [
    ["Should university be free?","Discuss both sides. Should govt pay? Why?","B2"],
    ["Is technology making us lazy?","Give opinion, 2 reasons, 1 example.","B2"],
    ["Should children learn English early?","Pros and cons. Your opinion.","B1"],
    ["Is city life better than village life?","Compare both. Which do you prefer?","B2"],
    ["Should homework be banned?","Argue for and against.","B1"],
    ["Is money the key to happiness?","Discuss. Give examples.","C1"],
    ["Should cars be banned in cities?","Environment vs convenience.","B2"],
    ["Is social media good for society?","Both sides, your view.","B2"],
    ["Should everyone learn a second language?","Why? Benefits?","B1"],
    ["Is fame good or bad?","Discuss advantages and disadvantages.","C1"]
  ],
  "Opinion": [
    ["Is social media good or bad?","2 reasons + 1 example from your life.","B2"],
    ["Online vs offline classes","Which better? 2 reasons + 1 disadvantage of other.","B1"],
    ["Should AI replace teachers?","Argue for or against with examples.","C1"],
    ["Is fast food bad?","Your opinion. Health vs convenience.","B1"],
    ["Should school start later?","Teen sleep, learning, pros cons.","B2"],
    ["Is TV still useful?","Entertainment vs education.","B1"],
    ["Should everyone exercise daily?","Health benefits, motivation.","A2"],
    ["Is shopping online better?","Compare online vs market.","B1"],
    ["Should phones be allowed in class?","Distraction vs learning tool.","B2"],
    ["Is travel better than reading?","Which teaches more? Why?","B2"]
  ],
  "Storytelling": [
    ["A funny memory from school","What happened? Who was there? Why funny?","B1"],
    ["A time you were very nervous","When? Why? What happened in end?","B2"],
    ["A scary experience","When? Where? How did you feel?","B2"],
    ["A happy day in your life","When? What happened? Why happy?","A2"],
    ["A time you helped someone","Who? What did you do? How felt?","B1"],
    ["A trip that went wrong","What went wrong? How solved?","B2"],
    ["Your first day at school / college","How felt? Who met? What happened?","A2"],
    ["A lie you told as a child","What lie? Why? What happened?","B1"],
    ["A surprise party","For whom? How planned? Reaction?","B1"],
    ["A time you got lost","Where? How? How found way?","B1"]
  ],
  "Work": [
    ["Describe your dream job","What job? Why? What skills needed?","B1"],
    ["Describe a difficult decision at work","Options? Choice? Why?","C1"],
    ["Describe your ideal boss","Qualities? Why? Example.","B2"],
    ["Describe a job you would hate","What job? Why hate?","B1"],
    ["Describe your first job","What? When? What learned?","B1"],
    ["Working from home vs office","Which better? Why?","B2"],
    ["Describe a successful person at work","Who? What does? Why successful?","B2"],
    ["Describe a meeting you attended","When? Topic? Outcome?","B1"],
    ["Describe a skill for your career","What skill? Why important? How improve?","B2"],
    ["Describe your future career plan","5 years? Steps? Goal?","B2"]
  ],
  "Travel": [
    ["Describe a trip you want to take","Where? Who with? What do?","B1"],
    ["Describe your favourite place in your city","Where? Why like? When go?","A1"],
    ["Describe a beach holiday","Where? What did? Best moment?","A2"],
    ["Describe a mountain trip","Where? Difficulty? View?","B1"],
    ["Describe travelling alone","Pros cons. Would you try?","B2"],
    ["Describe your dream vacation","Where? Budget? Activities?","B1"],
    ["Describe a historical place you visited","Where? History? Feeling?","B2"],
    ["Describe a train / bus journey","Where to? How long? Experience?","A2"],
    ["Describe a foreign country you like","Which? Why? What want to see?","B1"],
    ["Describe a road trip with friends","Who? Route? Funny moment?","B1"]
  ],
  "Image Description": [
    ["Describe this street market","What see? How many people? What doing? Colours?","A2"],
    ["Describe this family picnic","People, place, food, mood. What talking?","B1"],
    ["Describe this busy office","Office, people, doing, problems?","B2"],
    ["Describe this rainy street","Weather, people, clothes, mood.","B1"],
    ["Describe this birthday party","Who? Decorations? Cake? Mood?","A2"],
    ["Describe this classroom","Students, teacher, board, activity.","A2"],
    ["Describe this sports match","Game, players, crowd, score.","B1"],
    ["Describe this beautiful sunset","Sky, colours, place, feeling.","B1"],
    ["Describe this crowded train station","People, luggage, signs, hurry.","B2"],
    ["Describe this cooking kitchen","Cook, ingredients, tools, action.","A2"]
  ],
  "Video Description": [
    ["Watch and describe: A day in London","Watch 10 sec. Where? What saw? Most interesting?","B1"],
    ["Watch and describe: Cooking video","Watch 10 sec. Ingredients? Steps? Explain recipe.","B2"],
    ["Watch and describe: Nature documentary","Watch 10 sec. Animals, place, what happens.","B2"],
    ["Watch and describe: A football match","Watch 10 sec. Teams, goals, crowd, result.","B1"],
    ["Watch and describe: A morning vlog","Watch 10 sec. Routine, breakfast, plans.","A2"],
    ["Watch and describe: Science experiment","Watch 10 sec. What experiment? Result? Why?","B2"],
    ["Watch and describe: Travel vlog in Paris","Watch 10 sec. Places, food, people.","B1"],
    ["Watch and describe: A funny pet video","Watch 10 sec. Animal, what does, why funny.","A1"],
    ["Watch and describe: News report","Watch 10 sec. What news? Who? Where?","B2"],
    ["Watch and describe: Music concert","Watch 10 sec. Singer, stage, crowd, songs.","B1"]
  ],
  "Listen and Speak": [
    ["Listen and Repeat: Daily sentences","Listen, repeat, focus on stress.","A1"],
    ["Listen and Answer: At the cafe","Listen to question, answer in full sentences.","A2"],
    ["Listen and Repeat: IELTS sentence","Copy intonation like native.","B1"],
    ["Listen and Summarize: News story","Listen, summarize in own words.","B2"],
    ["Listen and Repeat: Greetings","Listen to 3 greetings, repeat them.","A1"],
    ["Listen and Answer: About your family","Listen, answer: How many people in family?","A2"],
    ["Listen and Repeat: Shopping phrases","Listen, repeat shopping phrases.","A2"],
    ["Listen and Dictation: Short paragraph","Listen, write what you hear, then speak it.","B1"],
    ["Listen and Repeat: Tongue twister","Repeat fast, clear pronunciation.","B2"],
    ["Listen and Answer: Job interview","Listen to interview question, answer.","B2"]
  ]
};
let tasks = [];
let idCounter = 1;
const imgPool = [
  "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=900",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=900",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900",
  "https://images.unsplash.com/photo-1428592953211-077101b2021b?w=900",
  "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900",
  "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
  "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=900",
  "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=900",
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=900"
];
const videoPool = [
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", backup:"https://www.w3schools.com/html/mov_bbb.mp4", poster:"https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", backup:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", poster:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", backup:"https://www.w3schools.com/html/movie.mp4", poster:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", backup:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", poster:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4", backup:"https://www.w3schools.com/html/mov_bbb.mp4", poster:"https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4", backup:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", poster:"https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4", backup:"https://www.w3schools.com/html/movie.mp4", poster:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4", backup:"https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", poster:"https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", backup:"https://www.w3schools.com/html/mov_bbb.mp4", poster:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=900"},
  {mp4:"https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", backup:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", poster:"https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900"}
];
const listenPool = [
  {text:"I wake up at seven o clock every morning and I make coffee for my family.", q:"What time does he wake up? What does he make?"},
  {text:"Hello, welcome to our cafe. What would you like to order today?", q:"Where is this? What is the question? Answer in a full sentence."},
  {text:"In my opinion, learning a new language opens up many opportunities for your future career.", q:"What opens up opportunities? Repeat the sentence."},
  {text:"Scientists in London have discovered a new way to clean the oceans using special robots that collect plastic waste.", q:"What did scientists discover? Summarize in your own words."},
  {text:"Good morning! How are you today? It is nice to meet you. My name is Sarah and I am from London.", q:"What is her name? Where is she from?"},
  {text:"Tell me about your family. How many people are there in your family? Who is the youngest?", q:"Answer: How many people in YOUR family?"},
  {text:"Excuse me, how much is this shirt? Do you have it in blue? I would like to try it on, please.", q:"What does the customer want? Repeat the shopping phrases."},
  {text:"Yesterday, my friend and I went to the park. We played football, ate ice cream, and watched the sunset together.", q:"What did they do in the park? Write then speak it."},
  {text:"She sells seashells by the seashore. Say it three times, fast and clear.", q:"Repeat the tongue twister 3 times fast."},
  {text:"Why do you want this job? What are your strengths? Where do you see yourself in five years?", q:"Answer one interview question in 30 seconds."}
];
Object.keys(raw).forEach(cat => {
  raw[cat].forEach((item, idx) => {
    const t = {id: idCounter++, cat, title: item[0], prompt: item[1], time: cat.includes("Part 2")||cat.includes("Part 3") ? "2 min" : "1 min", level: item[2]};
    if(cat==="Image Description") { t.type="image"; t.img = imgPool[idx]; }
    if(cat==="Video Description") { t.type="video"; t.video = videoPool[idx].mp4; t.videoBackup = videoPool[idx].backup; t.videoPoster = videoPool[idx].poster; }
    if(cat==="Listen and Speak") { t.type="listen"; t.listenText = listenPool[idx].text; t.listenQ = listenPool[idx].q; }
    tasks.push(t);
  });
});
let currentTask = null;
let isRecording = false;
let history = [];
let lastRecoIds = [];
let currentCategory = null;
let filterLevel = 'All';
let showListenText = false;
let mediaRecorder = null, audioChunks = [], audioStream = null, analyser = null, waveAnim = null, recordingStart = 0, lastRecordingUrl = '', lastTranscript = '', audioCtx = null, lastRecordingDuration = 0;
function saveState(){
  try{
    localStorage.setItem('fluentpulse_v1', JSON.stringify({
      history: history,
      name: document.getElementById('profileName')?.value || document.getElementById('userNameLabel')?.textContent || 'Demo Student',
      level: document.getElementById('profileLevel')?.value || 'B1',
      goal: document.getElementById('profileGoal')?.value || 'IELTS 6.5'
    }));
  }catch(e){}
}
function loadState(){
  try{
    const s = JSON.parse(localStorage.getItem('fluentpulse_v1') || 'null');
    if(!s) return;
    if(Array.isArray(s.history)) history = s.history;
    if(s.name){
      const pn = document.getElementById('profileName'); if(pn) pn.value = s.name;
      const un = document.getElementById('userNameLabel'); if(un) un.textContent = s.name;
      const topIcon = document.querySelector('.profile-icon:not(.large)');
      if(topIcon) topIcon.textContent = s.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
      const av = document.getElementById('profileAvatar'); if(av) av.textContent = s.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
      const sub = document.getElementById('profileSub'); if(sub) sub.textContent = `${s.name} — ${s.level || 'B1'}`;
    }
    if(s.level){ const pl = document.getElementById('profileLevel'); if(pl) pl.value = s.level; }
    if(s.goal){ const pg = document.getElementById('profileGoal'); if(pg) pg.value = s.goal; }
    const hList = document.getElementById('historyList');
    if(hList && history.length) hList.innerHTML = history.map(h=>`<div class="feedback-line"><b>${h.task}</b><br>${h.date} — Band ${h.band} ${h.wasReco ? '— From Recommended' : ''}</div>`).join('');
  }catch(e){}
}
function clearMyData(){
  if(!confirm('Delete all your progress on this device?')) return;
  try{ localStorage.removeItem('fluentpulse_v1'); }catch(e){}
  history = [];
  renderProgress();
  const hList = document.getElementById('historyList'); if(hList) hList.innerHTML = '<p style="font-size:14px">No feedback yet.</p>';
  updateStreak();
  alert('Cleared.');
}
loadState();
const catImages = {
  "Daily Life":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
  "IELTS Part 1":"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
  "IELTS Part 2":"https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800",
  "IELTS Part 3":"https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800",
  "Opinion":"https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800",
  "Storytelling":"https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=800",
  "Work":"https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
  "Travel":"https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
  "Image Description":"https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800",
  "Video Description":"https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800",
  "Listen and Speak":"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800"
};
function catTop(cat){
  const img = catImages[cat] || catImages["Daily Life"];
  return `<img src="${img}" loading="lazy" style="width:100%;height:170px;object-fit:cover;display:block" onerror="this.src='https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800'">`;
}
function taskTop(t){
  if(t.type==='image') return `<img src="${t.img}" loading="lazy" style="width:100%;height:170px;object-fit:cover;display:block">`;
  if(t.type==='video') return `<img src="${t.videoPoster}" loading="lazy" style="width:100%;height:170px;object-fit:cover;display:block">`;
  if(t.type==='listen') return `<img src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800" loading="lazy" style="width:100%;height:170px;object-fit:cover;display:block">`;
  const img = catImages[t.cat] || catImages["Daily Life"];
  return `<img src="${img}" loading="lazy" style="width:100%;height:170px;object-fit:cover;display:block">`;
}
function setLevel(l, btn){
  filterLevel = l;
  const row = document.querySelectorAll('.filter-row')[0];
  if(row) row.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  if(btn) btn.classList.add('active');
  const detail = document.getElementById('taskDetail');
  if(detail) detail.classList.add('hidden');
  document.querySelectorAll('.tab-page').forEach(el=>el.classList.add('hidden'));
  const homePage = document.getElementById('tab-home');
  if(homePage) homePage.classList.remove('hidden');
  if(currentCategory) renderTasks();
  else if(filterLevel === 'All') renderHome();
  else renderFilteredByLevel();
}
function renderFilteredByLevel(){
  currentCategory = null;
  const grid = document.getElementById('taskGrid');
  if(!grid) return;
  const list = tasks.filter(t => t.level === filterLevel);
  grid.innerHTML = `<div style="grid-column:1/-1"><button class="btn-ghost" onclick="clearLevel()">Clear Filter</button><h3 style="margin:12px 0 4px">Level ${filterLevel} — ${list.length} exercises</h3></div>` + list.map(t=>{
    return `<div class="card task-card" onclick="openTask(${t.id})">${taskTop(t)}<div class="card-body"><span class="pill">${t.cat.toUpperCase()} — ${t.level}</span><h4>${t.title}</h4><p>${t.prompt}</p><div class="meta"><span>${t.time} — ${t.level}</span><span class="badge">Start</span></div></div></div>`;
  }).join('');
  renderReco();
}
function clearLevel(){
  filterLevel = 'All';
  const row = document.querySelectorAll('.filter-row')[0];
  if(row){
    row.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    const allBtn = row.querySelector('.chip');
    if(allBtn) allBtn.classList.add('active');
  }
  renderHome();
}
function renderHome(){
  currentCategory = null;
  const grid = document.getElementById('taskGrid');
  if(!grid) return;
  grid.innerHTML = Object.keys(raw).map(cat => {
    const levels = [...new Set(raw[cat].map(x=>x[2]))].join(', ');
    return `<div class="card task-card" onclick="openCategory('${cat}')">${catTop(cat)}<div class="card-body"><span class="pill">${cat.toUpperCase()}</span><h4>${cat}</h4><p>10 exercises — Levels ${levels}</p><div class="meta"><span>10 exercises</span><span class="badge">Open</span></div></div></div>`;
  }).join('');
  renderReco();
}
function openCategory(cat){ currentCategory = cat; renderTasks(); }
function backToCategories(){ clearLevel(); window.scrollTo({top:0, behavior:'smooth'}); }
function renderTasks(){
  const grid = document.getElementById('taskGrid');
  if(!grid) return;
  if(!currentCategory){ renderHome(); return; }
  const q = (document.getElementById('searchBox')?.value || '').toLowerCase();
  const list = tasks.filter(t => t.cat===currentCategory && (filterLevel==='All' || t.level===filterLevel) && (t.title.toLowerCase().includes(q) || t.prompt.toLowerCase().includes(q)));
  grid.innerHTML = `<div style="grid-column:1/-1"><button class="btn-ghost" onclick="backToCategories()">Back</button><h3 style="margin:12px 0 4px">${currentCategory} — ${list.length} / 10</h3></div>` + list.map(t=>{
    return `<div class="card task-card" onclick="openTask(${t.id})">${taskTop(t)}<div class="card-body"><span class="pill">${t.cat.toUpperCase()} — ${t.level}</span><h4>${t.title}</h4><p>${t.prompt}</p><div class="meta"><span>${t.time} — ${t.level}</span><span class="badge">Start</span></div></div></div>`;
  }).join('') || `<p style="grid-column:1/-1;padding:20px;text-align:center">No ${filterLevel} exercises in ${currentCategory}. Try All Levels.</p>`;
  renderReco();
}
function renderReco(){
  const recoGrid = document.getElementById('recoGrid');
  if(!recoGrid) return;
  let reco;
  if(history.length === 0){
    reco = [tasks[80], tasks[90], tasks[100], tasks[0], tasks[30], tasks[60]];
  } else {
    const weakCat = history[0].cat;
    reco = tasks.filter(t => t.cat === weakCat).slice(0,6);
    if(reco.length < 6){
      const others = tasks.filter(t => t.cat !== weakCat).slice(0, 6 - reco.length);
      reco = [...reco, ...others];
    }
  }
  lastRecoIds = reco.map(t=>t.id);
  recoGrid.innerHTML = reco.map(t=>`<div class="card task-card" onclick="openTask(${t.id})">${taskTop(t)}<div class="card-body"><span class="pill">RECOMMENDED — ${t.cat.toUpperCase()} — ${t.level}</span><h4>${t.title}</h4><p>${t.prompt}</p><div class="meta"><span>${t.time}</span><span class="badge">Practice</span></div></div></div>`).join('');
}
renderHome();
function playListen(text, rate){ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang='en-US'; u.rate = rate || 0.9; speechSynthesis.speak(u); }
function toggleListenText(){ showListenText = !showListenText; const el = document.getElementById('listenTextBox'); if(el) el.style.display = showListenText ? 'block' : 'none'; const btn = document.getElementById('showTextBtn'); if(btn) btn.textContent = showListenText ? 'Hide Text' : 'Show Text'; }
function play10Sec(){ const v = document.getElementById('taskVideo'); if(!v) return; v.currentTime = 0; v.play(); setTimeout(()=>{ v.pause(); }, 10000); }
function switchVideoToBackup(v){ if(v.dataset.triedBackup) return; v.dataset.triedBackup = '1'; v.src = currentTask.videoBackup; v.load(); v.play().catch(()=>{}); }
function switchTab(name){
  document.querySelectorAll('.tab-page').forEach(el=>el.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  const map = {tasks:'tab-tasks', home:'tab-home', recommended:'tab-recommended', progress:'tab-progress', history:'tab-history'};
  let targetId = map[name];
  if(name==='home' && !document.getElementById('tab-home')) targetId='tab-tasks';
  if(document.getElementById(targetId)) document.getElementById(targetId).classList.remove('hidden');
  const btn = document.querySelector(`[data-tab="${name}"]`);
  if(btn) btn.classList.add('active');
  if(name==='home'){
    if(filterLevel !== 'All' && !currentCategory) renderFilteredByLevel();
    else renderHome();
  }
  if(name==='progress') renderProgress();
  const detail = document.getElementById('taskDetail');
  if(detail && name!=='tasks' && name!=='home') detail.classList.add('hidden');
}
function openTask(id){
  currentTask = tasks.find(t=>t.id===id);
  showListenText = false;
  lastRecordingUrl = ''; lastTranscript = ''; lastRecordingDuration = 0;
  const wave = document.getElementById('waveCanvas'); if(wave) wave.style.display='none';
  const pb = document.getElementById('playbackBox'); if(pb) pb.style.display='none';
  const rb = document.getElementById('recordBtn'); if(rb){ rb.textContent='Start Recording'; rb.classList.remove('recording'); }
  document.querySelectorAll('.tab-page').forEach(el=>el.classList.add('hidden'));
  document.getElementById('taskDetail').classList.remove('hidden');
  document.getElementById('taskCard').innerHTML = `
    <span class="pill">${currentTask.cat.toUpperCase()} — ${currentTask.time} — ${currentTask.level}</span>
    <h3>${currentTask.title}</h3>
    <p>${currentTask.prompt}</p>
    ${currentTask.type==='image' ? `<img class="media-img" src="${currentTask.img}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900'">` : ''}
    ${currentTask.type==='video' ? `<div class="media-video-wrap"><video id="taskVideo" controls playsinline preload="metadata" poster="${currentTask.videoPoster}" onerror="switchVideoToBackup(this)" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000"><source src="${currentTask.video}" type="video/mp4"><source src="${currentTask.videoBackup}" type="video/mp4"></video></div><div style="margin-top:12px"><button class="btn-dark small" onclick="play10Sec()">Play 10 Sec</button></div>` : ''}
    ${currentTask.type==='listen' ? `<div class="audio-box"><div class="audio-icon">A</div><div style="flex:1"><div style="font-weight:700;margin-bottom:6px">Listen first, then answer</div><div style="font-size:13px;margin-bottom:10px">${currentTask.listenQ || ''}</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="audio-btn" onclick="playListen('${currentTask.listenText.replace(/'/g,"")}', 0.9)">Play</button><button class="audio-btn" style="background:#fff;color:#1A1A1A;border:1px solid #E5E5E5" onclick="playListen('${currentTask.listenText.replace(/'/g,"")}', 0.65)">Slow</button><button class="audio-btn" id="showTextBtn" style="background:#EAEAEA;color:#1A1A1A" onclick="toggleListenText()">Show Text</button></div><div id="listenTextBox" style="display:none;margin-top:10px" class="audio-text">"${currentTask.listenText}"</div></div></div>` : ''}`;
  document.getElementById('feedbackCard').classList.add('hidden');
  document.getElementById('answerText').value = '';
  const rs = document.getElementById('recordStatus'); if(rs) rs.textContent = '';
  window.scrollTo({top:0, behavior:'smooth'});
}
function backToTasks(){ if(currentCategory){ renderTasks(); switchTab('home'); document.getElementById('taskDetail').classList.add('hidden'); } else switchTab('home'); }
async function toggleRecord(){
  const btn = document.getElementById('recordBtn');
  const status = document.getElementById('recordStatus');
  const canvas = document.getElementById('waveCanvas');
  const ctx = canvas.getContext('2d');
  if(!isRecording){
    try{ audioStream = await navigator.mediaDevices.getUserMedia({audio:true}); }
    catch(e){ if(status) status.textContent = 'Mic blocked. Allow mic or type your answer.'; return; }
    isRecording = true; recordingStart = Date.now(); audioChunks = [];
    btn.textContent = 'Stop Recording'; btn.classList.add('recording');
    if(status) status.textContent = '';
    canvas.style.display = 'block';
    document.getElementById('playbackBox').style.display = 'none';
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioCtx.createMediaStreamSource(audioStream);
    analyser = audioCtx.createAnalyser(); analyser.fftSize = 2048; source.connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    function drawWave(){
      if(!isRecording) return;
      analyser.getByteTimeDomainData(data);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.strokeStyle = '#E5E5E5'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, canvas.height/2); ctx.lineTo(canvas.width, canvas.height/2); ctx.stroke();
      ctx.strokeStyle = '#141210'; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath();
      const slice = canvas.width / data.length;
      let x = 0;
      for(let i=0;i<data.length;i++){
        const v = (data[i]-128)/128;
        const y = canvas.height/2 + v * (canvas.height*0.38);
        if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
        x += slice;
      }
      ctx.stroke();
      ctx.fillStyle = '#141210'; ctx.beginPath(); ctx.arc(18, 18, 4, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#1A1A1A'; ctx.font = '600 13px Inter'; ctx.fillText(`${Math.floor((Date.now()-recordingStart)/1000)}s`, 30, 22);
      waveAnim = requestAnimationFrame(drawWave);
    }
    drawWave();
    lastTranscript = '';
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(SpeechRec){
      try{
        window._recog = new SpeechRec();
        window._recog.continuous = true; window._recog.interimResults = true; window._recog.lang = 'en-US';
        window._recog.onresult = (e)=>{ let t=''; for(let i=0;i<e.results.length;i++) t+=e.results[i][0].transcript+' '; lastTranscript = t.trim(); document.getElementById('answerText').value = lastTranscript; };
        window._recog.onerror = ()=>{};
        window._recog.onend = ()=>{ if(isRecording){ try{ window._recog.start(); }catch(e){} } };
        window._recog.start();
      }catch(e){}
    }
    mediaRecorder = new MediaRecorder(audioStream);
    mediaRecorder.ondataavailable = e=>{ if(e.data.size>0) audioChunks.push(e.data); };
    mediaRecorder.onstop = ()=>{
      const blob = new Blob(audioChunks, {type:'audio/webm'});
      lastRecordingUrl = URL.createObjectURL(blob);
      lastRecordingDuration = (Date.now()-recordingStart)/1000;
      document.getElementById('playbackAudio').src = lastRecordingUrl;
      document.getElementById('playbackBox').style.display = 'block';
      const dur = lastRecordingDuration.toFixed(1);
      document.getElementById('playbackInfo').textContent = `${dur}s`;
      const tb = document.getElementById('transcriptBox');
      if(lastTranscript) tb.textContent = `"${lastTranscript}"`;
      else tb.textContent = 'Voice recorded — tap Get Feedback to see your Band.';
      if(audioStream) audioStream.getTracks().forEach(t=>t.stop());
      if(audioCtx) audioCtx.close().catch(()=>{});
    };
    mediaRecorder.start();
  } else {
    isRecording = false;
    if(window._recog) try{ window._recog.stop(); }catch(e){}
    cancelAnimationFrame(waveAnim);
    btn.textContent = 'Start Recording'; btn.classList.remove('recording');
    if(status) status.textContent = '';
    if(mediaRecorder && mediaRecorder.state!=='inactive') mediaRecorder.stop();
  }
}
function submitAnswer(){
  const text = (document.getElementById('answerText').value || '').trim();
  const hasAudio = !!lastRecordingUrl;
  let words = text ? text.split(/\s+/).filter(w=>w.length>0).length : 0;
  let isEstimated = false;
  if(hasAudio && words === 0 && lastRecordingDuration > 0){
    words = Math.round(lastRecordingDuration * 2.5);
    isEstimated = true;
  }
  if(!text && !hasAudio){
    const card = document.getElementById('feedbackCard');
    card.innerHTML = `<h3>No answer yet</h3><p>Record your voice or type your answer first.</p>`;
    card.classList.remove('hidden'); return;
  }
  const lower = text.toLowerCase();
  let grammarNotes = [];
  if(lower.includes('i goed')) grammarNotes.push('You wrote "I goed" — correct is "I went".');
  if(lower.includes('i is') || lower.includes('he go ') || lower.includes('she go ')) grammarNotes.push('Check: "I am", "He goes", "She goes".');
  if(lower.includes('more better')) grammarNotes.push('You wrote "more better" — just "better".');
  if(grammarNotes.length===0 && text) grammarNotes.push('No clear grammar errors found in your answer.');
  if(!text && hasAudio) grammarNotes.push('You spoke well! To check grammar, also type 1-2 lines of what you said next time.');
  const fillers = (lower.match(/\b(um|uh|like|you know|actually|basically)\b/g) || []).length;
  const wpm = lastRecordingDuration > 0 ? Math.round((words / lastRecordingDuration) * 60) : 0;
  const uniqueWords = new Set(lower.split(/\s+/).filter(w=>w.length>2)).size;
  const vocabRange = words > 0 ? (uniqueWords / words) : 0;
  let band = 5.0;
  if(words >= 40 && wpm >= 90) band = 6.0;
  if(words >= 70 && wpm >= 110 && fillers <= 3) band = 6.5;
  if(words >= 100 && wpm >= 120 && fillers <= 2 && vocabRange > 0.45) band = 7.0;
  if(fillers >= 5) band = Math.max(5.0, band - 0.5);
  const linking = ['because','so','and then','for example','in my opinion','however','firstly','finally'].filter(w=>lower.includes(w));
  const vocabNote = `WPM: ${wpm} | Fillers: ${fillers} (${fillers>=5 ? 'Too many um/uh - pause instead' : 'Good control'}) | Unique words: ${uniqueWords}. ${linking.length>0 ? `You used: ${linking.join(', ')}.` : `Try: "because", "for example".`}`;
  const displayText = text ? `"${text.substring(0,220)}${text.length>220?'...':''}"` : hasAudio ? `🎤 Your voice was recorded for ${lastRecordingDuration.toFixed(0)}s. You spoke, that is what counts!` : 'No text.';
  const wordsLine = isEstimated ? `Words: ~${words} (estimated from ${lastRecordingDuration.toFixed(0)}s speaking)` : `Words: ${words}`;
  const fluencyLine = hasAudio && lastRecordingDuration >= 30 ? `Great! You spoke for ${lastRecordingDuration.toFixed(0)}s — almost full 1 minute.` : hasAudio && lastRecordingDuration >= 10 ? `Good! You spoke for ${lastRecordingDuration.toFixed(0)}s. Try full 1 minute next time.` : hasAudio ? `Recording was short (${lastRecordingDuration.toFixed(0)}s). Try full 1 minute.` : words<20 ? 'Answer was short. Try 40+ words.' : 'Good length.';
  const fb = `<h3>Feedback — Band ${band} ${hasAudio ? '— Audio saved 🎤' : ''}</h3><div class="feedback-line"><b>Your words:</b> ${displayText}<br>${wordsLine}</div><div class="feedback-line"><b>Fluency:</b> ${fluencyLine}</div><div class="feedback-line"><b>Vocabulary:</b> ${vocabNote}</div><div class="feedback-line"><b>Grammar:</b> ${grammarNotes.join('<br>')}</div>${hasAudio ? `<div class="feedback-line"><b>Your Recording:</b> <audio controls src="${lastRecordingUrl}" style="width:100%;margin-top:8px"></audio></div>` : ''}`;
  const card = document.getElementById('feedbackCard'); card.innerHTML = fb; card.classList.remove('hidden');
  const wasReco = lastRecoIds.includes(currentTask.id);
  const now = new Date();
  const dateKey = now.getFullYear() + '-' + (now.getMonth()+1) + '-' + now.getDate();
  history.unshift({task: currentTask.title, cat: currentTask.cat, band, date: now.toLocaleDateString(), dateKey: dateKey, wasReco, words, wpm: wpm, fillers: fillers, duration: Math.round(lastRecordingDuration)});
  saveState();
  updateStreak();
  renderProgress();
  const hList = document.getElementById('historyList'); if(hList) hList.innerHTML = history.map(h=>`<div class="feedback-line"><b>${h.task}</b><br>${h.date} — Band ${h.band} ${h.wasReco ? '— From Recommended' : ''}</div>`).join('');
  renderReco(); card.scrollIntoView({behavior:'smooth'});
}
function openProfile(){
  const name = document.getElementById('profileName')?.value || document.getElementById('userNameLabel')?.textContent || 'Demo Student';
  const level = document.getElementById('profileLevel')?.value || 'B1';
  const av = document.getElementById('profileAvatar');
  if(av) av.textContent = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const sub = document.getElementById('profileSub');
  if(sub) sub.textContent = `${name} — ${level}`;
  const m = document.getElementById('profileModal'); if(m) m.classList.remove('hidden');
}
function closeProfile(){ const m = document.getElementById('profileModal'); if(m) m.classList.add('hidden'); }
function renderProgress(){
  const canvas = document.getElementById('progressChart');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle = '#fff'; ctx.fillRect(0,0,W,H);
  if(history.length === 0){
    ctx.fillStyle = '#6E6E6E'; ctx.font = '600 14px Inter'; ctx.fillText('No practice yet. Complete a task to see your graph.', 24, 40);
    return;
  }
  const data = [...history].reverse();
  const first = data[0].band, last = data[data.length-1].band;
  const improve = (last - first).toFixed(1);
  const recoDone = history.filter(h=>h.wasReco).length;
  const sb = document.getElementById('statBand'); if(sb) sb.textContent = last.toFixed(1);
  const sf = document.getElementById('statFirst'); if(sf) sf.textContent = first.toFixed(1);
  const si = document.getElementById('statImprove'); if(si) si.textContent = (improve >= 0 ? '+' : '') + improve;
  const sr = document.getElementById('statReco'); if(sr) sr.textContent = `${recoDone} practised`;
  const pt = document.getElementById('progressText');
  if(pt) pt.textContent = history.length===1 ? `First attempt: Band ${first}. Do a Recommended task next to see improvement.` : `You improved ${improve >= 0 ? '+' : ''}${improve} band from ${first} to ${last}. ${recoDone>0 ? `You practised ${recoDone} Recommended task(s) — that is where improvement came from.` : 'You have not practised a Recommended task yet — try one, it is chosen for your weak area.'}`;
  const minB = 4, maxB = 8;
  const padL = 44, padR = 20, padT = 20, padB = 30;
  const X = i => padL + (W-padL-padR) * (data.length===1 ? 0.5 : i/(data.length-1));
  const Y = b => padT + (H-padT-padB) * (1 - (b-minB)/(maxB-minB));
  ctx.strokeStyle = '#E5E5E5'; ctx.lineWidth = 1; ctx.fillStyle = '#6E6E6E'; ctx.font = '12px Inter';
  for(let b=minB; b<=maxB; b+=1){
    ctx.beginPath(); ctx.moveTo(padL, Y(b)); ctx.lineTo(W-padR, Y(b)); ctx.stroke();
    ctx.fillText(b.toFixed(1), 10, Y(b)+4);
  }
  ctx.strokeStyle = '#141210'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
  data.forEach((d,i)=>{ if(i===0) ctx.moveTo(X(i), Y(d.band)); else ctx.lineTo(X(i), Y(d.band)); });
  ctx.stroke();
  data.forEach((d,i)=>{
    ctx.fillStyle = d.wasReco ? '#141210' : '#fff';
    ctx.strokeStyle = '#141210'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(X(i), Y(d.band), 6, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#141210'; ctx.font = '700 12px Inter'; ctx.fillText(d.band.toFixed(1), X(i)-10, Y(d.band)-12);
    ctx.fillStyle = '#6E6E6E'; ctx.font = '11px Inter'; ctx.fillText(d.wasReco ? 'Reco' : d.cat.split(' ')[0], X(i)-14, H-10);
  });
  const list = document.getElementById('progressFeedbackList');
  if(list) list.innerHTML = `<h4 style="font-family:Fraunces,serif;margin:0 0 8px">All Feedbacks</h4>` + [...history].map((h,i)=>{
    const prev = history[i+1];
    const diff = prev ? (h.band - prev.band).toFixed(1) : '—';
    return `<div class="feedback-line"><b>${h.task}</b> — ${h.cat} — ${h.date}<br>Band ${h.band} ${prev ? `(${diff>=0?'+':''}${diff} vs previous)` : '(first)'} ${h.wasReco ? '— From Recommended' : '— Not from Recommended'}</div>`;
  }).join('');
}
function showLogin(){ document.getElementById('loginModal').classList.remove('hidden'); }
function closeLogin(){ document.getElementById('loginModal').classList.add('hidden'); }
function doLogin(){
  const name = document.getElementById('loginName').value || 'Student';
  document.getElementById('userNameLabel').textContent = name;
  const topIcon = document.querySelector('.profile-icon:not(.large)');
  if(topIcon) topIcon.textContent = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  document.getElementById('topRight').classList.add('hidden'); document.getElementById('userChip').classList.remove('hidden'); closeLogin(); saveState();
}
function loginAsDemo(){
  document.getElementById('userNameLabel').textContent = 'Demo Student';
  const topIcon = document.querySelector('.profile-icon:not(.large)'); if(topIcon) topIcon.textContent = 'DS';
  document.getElementById('topRight').classList.add('hidden'); document.getElementById('userChip').classList.remove('hidden'); saveState();
}
function logout(){ document.getElementById('topRight').classList.remove('hidden'); document.getElementById('userChip').classList.add('hidden'); }
function saveProfile(){
  const name = document.getElementById('profileName').value || 'Demo Student';
  const level = document.getElementById('profileLevel')?.value || 'B1';
  document.getElementById('userNameLabel').textContent = name;
  const initials = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const av = document.getElementById('profileAvatar'); if(av) av.textContent = initials;
  const sub = document.getElementById('profileSub'); if(sub) sub.textContent = `${name} — ${level}`;
  const topIcon = document.querySelector('.profile-icon:not(.large)'); if(topIcon) topIcon.textContent = initials;
  const ps = document.getElementById('profileSaved'); if(ps) ps.textContent = 'Saved.';
  saveState();
}
function getTodayStr(){
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate();
}
function getStreak(){
  if(!window.history || history.length === 0) return 0;
  const keys = history.map(h => h.dateKey ? h.dateKey : h.date);
  const uniqueKeys = [...new Set(keys)].sort().reverse();
  let streak = 0;
  let check = new Date();
  if(uniqueKeys[0] !== getTodayStr() && uniqueKeys[0] !== check.toLocaleDateString()){
    check.setDate(check.getDate() - 1);
  }
  for(let d of uniqueKeys){
    const cs = check.getFullYear() + '-' + (check.getMonth()+1) + '-' + check.getDate();
    const checkLocale = check.toLocaleDateString();
    if(d === cs || d === checkLocale){
      streak++;
      check.setDate(check.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}
function updateStreak(){
  const el = document.getElementById('streakText');
  if(el){
    const s = getStreak();
    el.textContent = s === 0 ? 'Start your streak today' : s === 1 ? '1 day streak 🔥' : s + ' day streak 🔥';
  }
  const name = document.getElementById('profileName')?.value || 'Demo Student';
  const initials = name.trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const top = document.getElementById('topAvatar');
  if(top) top.textContent = initials;
  const prof = document.getElementById('profileAvatar');
  if(prof) prof.textContent = initials;
}
function speakToday(){
  let task = null;
  if(window.lastRecoIds && lastRecoIds.length > 0){
    const pool = tasks.filter(t => lastRecoIds.includes(t.id));
    if(pool.length) task = pool[Math.floor(Math.random()*pool.length)];
  }
  if(!task) task = tasks[Math.floor(Math.random()*tasks.length)];
  openTask(task.id);
}
// ===== FIXED: Export My Progress CSV - NO duplicate button, NO S001 =====
function exportPilotCSV(){
  if(history.length === 0){
    alert('No data yet. Do 1 speaking task first, then export.');
    return;
  }
  let csv = 'Date,Category,Task,Attempt_Number,Band,WPM,Fillers,Words,Duration_Sec,Was_Recommended,Weak_Spot\n';
  const ordered = [...history].reverse();
  ordered.forEach((h, i) => {
    let weak = 'Fluency';
    if((h.fillers||0) >= 4) weak = 'Filler Words';
    else if((h.words||0) < 40) weak = 'Vocabulary / Length';
    else if(h.band >= 6.5) weak = 'Grammar / Accuracy';
    const safeTask = (h.task || '').replace(/,/g, ' ');
    const safeCat = (h.cat || '').replace(/,/g, ' ');
    csv += `${h.date},${safeCat},${safeTask},${i+1},${h.band},${h.wpm||''},${h.fillers||0},${h.words||''},${h.duration||''},${h.wasReco ? 'Yes' : 'No'},${weak}\n`;
  });
  const blob = new Blob([csv], {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fluentpulse-my-progress.csv';
  a.click();
  URL.revokeObjectURL(url);
}
// NO auto-injected button here - button is in index.html only
updateStreak();
// ===== FIX: Modals can ALWAYS be closed =====
window.addEventListener('load', () => {
  ['profileModal','loginModal'].forEach(id => {
    const m = document.getElementById(id);
    if(m){
      m.classList.add('hidden');
      // Click dark background = close
      m.addEventListener('click', (e) => {
        if(e.target === m){
          if(id === 'profileModal') closeProfile();
          if(id === 'loginModal') closeLogin();
        }
      });
    }
  });
  document.getElementById('taskDetail')?.classList.add('hidden');
  // Remove any old duplicate export button if it exists from cache
  const old = document.getElementById('exportCsvBtn');
  if(old) old.remove();
});
// ESC key closes any open modal
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){
    closeProfile();
    closeLogin();
  }
});