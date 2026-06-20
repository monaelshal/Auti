/* ═══════════════════════════════════════════
   AutiCare — Community Page
   community.js
═══════════════════════════════════════════ */

// ── Default Data ──
const DEFAULT_POSTS = [
  {
    id: 1, author: 'Sara M.', avatar: '👩',
    time: '2 hours ago', tag: 'Activities',
    title: 'Bubble play changed everything for us!',
    body: 'We started the bubble activity 3 weeks ago and I cannot believe the difference. My son Ahmed (4 years old) is now making eye contact during play for the first time. He actually reaches for the bubbles and looks at me to blow more — that\'s joint attention! Don\'t give up on the small things.',
    likes: 24, replies: 8
  },
  {
    id: 2, author: 'Khaled R.', avatar: '👨',
    time: '5 hours ago', tag: 'Screening',
    title: 'The M-CHAT-R screening gave us direction',
    body: 'As a father I was in denial for months. My wife convinced me to try the screening on AutiCare. The results showed Medium Risk and the recommendations helped us find Dr. Amira in Cairo. We now have a diagnosis and a plan. Early action matters.',
    likes: 31, replies: 12
  },
  {
    id: 3, author: 'Nadia H.', avatar: '👩',
    time: '1 day ago', tag: 'Specialists',
    title: 'Tips for first specialist appointment',
    body: 'Going to your first appointment can be overwhelming. Here\'s what helped us: 1) Bring a video of your child\'s typical behavior at home. 2) Write down your observations for the past 2 weeks. 3) Don\'t be afraid to ask questions — you know your child best. The specialist is your partner, not your judge.',
    likes: 47, replies: 19
  }
];

const DEFAULT_QA = [
  {
    id: 1, author: 'Mona K.', time: '3 hours ago',
    question: 'My son is 3 years old and still not speaking. Should I be concerned?',
    answers: [
      { author: 'Dr. Khaled M. ✓', text: 'Speech delay can have many causes. The key milestone is whether your child is communicating in other ways — pointing, making eye contact, responding to their name. I recommend a speech evaluation. Feel free to book a consultation through the Specialists page.', time: '2 hours ago' },
      { author: 'Sara (Parent)', text: 'Our daughter was non-verbal at 3 and started speaking at 4.5 after speech therapy. Don\'t lose hope — every child\'s timeline is different.', time: '1 hour ago' }
    ]
  },
  {
    id: 2, author: 'Ahmed T.', time: '1 day ago',
    question: 'How do I explain autism to my other children (ages 6 and 8)?',
    answers: [
      { author: 'Nadia H. (Parent)', text: 'We used the book "My Brother is Different" — it\'s in Arabic and perfect for that age. We also told them that their brother\'s brain works in a special way that makes some things harder and some things easier. Kids are more understanding than we expect.', time: '20 hours ago' }
    ]
  },
  {
    id: 3, author: 'Layla F.', time: '2 days ago',
    question: 'What sensory activities work best for children who hate being touched?',
    answers: [
      { author: 'AutiCare Team ✓', text: 'Start with dry sensory bins (rice, beans) where the child controls the touch. Never force contact. Gradually introduce different textures over weeks. The Sensory Bin activity on our platform has a step-by-step guide for touch-sensitive children.', time: '2 days ago' }
    ]
  }
];

// ── Load Data from localStorage ──
function loadPosts() {
  return JSON.parse(localStorage.getItem('community_posts') || 'null') || DEFAULT_POSTS;
}
function loadQA() {
  return JSON.parse(localStorage.getItem('community_qa') || 'null') || DEFAULT_QA;
}
function savePosts(posts) { localStorage.setItem('community_posts', JSON.stringify(posts)); }
function saveQA(qa) { localStorage.setItem('community_qa', JSON.stringify(qa)); }

// ── Tabs ──
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.getElementById('content-' + tab).classList.add('active');
}

// ── Render Stories ──
const STORIES = [
  { emoji: '👩', name: 'Rania S.', location: 'Cairo', tag: '🌟 Milestone', quote: '"The day my daughter said Mama for the first time after 3 years — I cried for an hour. Speech therapy and the activities on this platform made it possible."', text: 'Rania\'s daughter Nour was diagnosed at age 2. After 18 months of consistent therapy and home activities, Nour now attends a mainstream school with support.', likes: 89 },
  { emoji: '👨', name: 'Tarek A.', location: 'Alexandria', tag: '💪 Progress', quote: '"I used to dread taking my son outside. Now we go to the park every Friday. Sensory therapy changed our lives."', text: 'Tarek\'s son Omar had severe sensory sensitivities. Through gradual exposure and the sensory activities, he now tolerates crowded spaces much better.', likes: 64 },
  { emoji: '👩', name: 'Heba M.', location: 'Tanta', tag: '❤️ Connection', quote: '"My son looked me in the eyes during bubble play and laughed. That moment made all the hard days worth it."', text: 'Heba started the AutiCare activities with her son Ziad (3 years). Within 6 weeks, his joint attention improved dramatically and they now have a daily play routine.', likes: 112 },
];

function renderStories() {
  const grid = document.getElementById('storiesGrid');
  grid.innerHTML = STORIES.map((s, i) => `
    <div class="story-card">
      <div class="story-header">
        <div class="story-avatar">${s.emoji}</div>
        <div class="story-author">
          <h4>${s.name}</h4>
          <p>📍 ${s.location}</p>
        </div>
      </div>
      <span class="story-tag">${s.tag}</span>
      <div class="story-quote">${s.quote}</div>
      <p class="story-text">${s.text}</p>
      <div class="story-likes" onclick="likeStory(${i}, this)">
        ♥ <span>${s.likes}</span> parents found this helpful
      </div>
    </div>
  `).join('');
}

function likeStory(i, el) {
  STORIES[i].likes++;
  el.querySelector('span').textContent = STORIES[i].likes;
  el.style.color = '#e74c3c';
}

// ── Render Posts ──
function renderPosts() {
  const posts = loadPosts();
  const list = document.getElementById('postsList');
  list.innerHTML = posts.map((p, i) => `
    <div class="post-card">
      <div class="post-head">
        <div class="post-avatar">${p.avatar}</div>
        <div class="post-meta">
          <h4>${p.author}</h4>
          <span>${p.time}</span>
        </div>
        <span class="post-tag" style="margin-left:auto">${p.tag}</span>
      </div>
      <div class="post-title">${p.title}</div>
      <div class="post-body">${p.body}</div>
      <div class="post-footer">
        <button class="post-action" onclick="likePost(${i}, this)">♥ <span>${p.likes}</span> Helpful</button>
        <button class="post-action">💬 ${p.replies} Replies</button>
      </div>
    </div>
  `).join('');
}

function likePost(i, btn) {
  const posts = loadPosts();
  posts[i].likes++;
  savePosts(posts);
  btn.querySelector('span').textContent = posts[i].likes;
  btn.style.color = '#e74c3c';
}

// ── New Post Modal ──
function openNewPost() { document.getElementById('postModal').classList.add('open'); }
function closeModal() {
  document.getElementById('postModal').classList.remove('open');
  document.getElementById('qaModal').classList.remove('open');
}

function submitPost() {
  const author = document.getElementById('postAuthor').value.trim();
  const title  = document.getElementById('postTitle').value.trim();
  const body   = document.getElementById('postBody').value.trim();
  const tag    = document.getElementById('postTag').value;
  if (!author || !title || !body) { alert('Please fill in all fields.'); return; }

  const posts = loadPosts();
  posts.unshift({
    id: Date.now(), author, avatar: '👤',
    time: 'Just now', tag, title, body, likes: 0, replies: 0
  });
  savePosts(posts);
  renderPosts();
  closeModal();
  document.getElementById('postAuthor').value = '';
  document.getElementById('postTitle').value = '';
  document.getElementById('postBody').value = '';

  // Update tab badge
  document.querySelector('#tab-posts .tab-badge').textContent = posts.length;
}

// ── Render Q&A ──
function renderQA() {
  const qaList = loadQA();
  const list = document.getElementById('qaList');
  list.innerHTML = qaList.map((q, i) => `
    <div class="qa-card">
      <div class="qa-question">
        <span class="qa-q-icon">❓</span>
        <span>${q.question}</span>
      </div>
      <div class="qa-meta">Asked by ${q.author} · ${q.time}</div>
      <div class="qa-answers">
        ${q.answers.map(a => `
          <div class="qa-answer">
            <div class="qa-answer-meta">${a.author} · ${a.time}</div>
            ${a.text}
          </div>
        `).join('')}
      </div>
      <button class="qa-reply-btn" onclick="openReply(${i})">+ Add Answer</button>
    </div>
  `).join('');
}

// ── Ask Question Modal ──
function openAskQuestion() { document.getElementById('qaModal').classList.add('open'); }

function submitQuestion() {
  const author   = document.getElementById('qaAuthor').value.trim();
  const question = document.getElementById('qaQuestion').value.trim();
  if (!author || !question) { alert('Please fill in all fields.'); return; }

  const qa = loadQA();
  qa.unshift({ id: Date.now(), author, time: 'Just now', question, answers: [] });
  saveQA(qa);
  renderQA();
  closeModal();
  document.getElementById('qaAuthor').value = '';
  document.getElementById('qaQuestion').value = '';
  document.querySelector('#tab-qa .tab-badge').textContent = qa.length;
}

function openReply(i) {
  const name = prompt('Your name:');
  const text = prompt('Your answer:');
  if (!name || !text) return;
  const qa = loadQA();
  qa[i].answers.push({ author: name, text, time: 'Just now' });
  saveQA(qa);
  renderQA();
}

// ── Close on overlay click ──
document.getElementById('postModal').addEventListener('click', function(e) { if (e.target === this) closeModal(); });
document.getElementById('qaModal').addEventListener('click', function(e) { if (e.target === this) closeModal(); });

// ── Init ──
renderStories();
renderPosts();
renderQA();
