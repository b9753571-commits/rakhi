/* The content is intentionally data-driven: edit /config files to personalize the journey. */
const byId = id => document.getElementById(id);
const name = settings.brotherName;
const screens = [...document.querySelectorAll('.screen')];
let currentStep = 0;
let musicStarted = false;
const music = byId('music');
byId('nameOpening').textContent = name;
document.querySelectorAll('.name').forEach(el => el.textContent = name);
music.src = settings.backgroundMusic;

function goTo(id) {
  const next = byId(id);
  if (!next) return;
  screens.forEach(screen => screen.classList.remove('active'));
  next.classList.add('active');
  currentStep = Number(next.dataset.step || currentStep);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function startMusic() {
  if (musicStarted) return;
  musicStarted = true;
  music.volume = 0;
  music.play().then(() => {
    let volume = 0;
    const fade = setInterval(() => { volume += .04; music.volume = Math.min(volume, .36); if (volume >= .36) clearInterval(fade); }, 100);
    byId('musicToggle').querySelector('b').textContent = 'sound on';
  }).catch(() => { musicStarted = false; });
}
function showToast(message) { const toast = byId('toast'); toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600); }
function openModal(content) { byId('modalContent').innerHTML = content; byId('mediaModal').classList.remove('hidden'); }
function closeModal() { byId('mediaModal').classList.add('hidden'); byId('modalContent').innerHTML = ''; }

document.addEventListener('click', event => { if (event.target === byId('mediaModal')) closeModal(); });
byId('closeModal').addEventListener('click', closeModal);
byId('musicToggle').addEventListener('click', () => { if (!musicStarted) { startMusic(); return; } if (music.paused) { music.play(); byId('musicToggle').querySelector('b').textContent = 'sound on'; } else { music.pause(); byId('musicToggle').querySelector('b').textContent = 'sound off'; } });
byId('openSurprise').addEventListener('click', () => { startMusic(); goTo('intro'); });
document.querySelector('#intro .next-btn').addEventListener('click', () => goTo('letter'));

const letter = `Humari fights, masti, teasing aur pagalpan shayad kabhi khatam nahi hoga 😂❤️<br><br>Kabhi tu mujhe irritate karega, kabhi main tujhe irritate karungi... aur phir dono pretend karenge ki kuch hua hi nahi 😭😂<br><br>But sach bolu... chahe main tujhe kitna bhi tang karu, tu mere liye bahut special hai. ❤️<br><br>Tu sirf mera bhai nahi hai... tu meri family hai, mera dost hai aur meri life ka ek bahut important part hai.<br><br>Thank you for all the memories, laughter aur moments jo humne saath spend kiye hain. ❤️`;
byId('openLetter').addEventListener('click', () => { byId('openLetter').classList.add('opened'); byId('letterHint').textContent = 'A little note, just for you'; byId('letterCard').classList.add('show'); let index = 0; const target = byId('letterText'); target.innerHTML = ''; const type = () => { if (index < letter.length) { target.innerHTML = letter.slice(0, ++index); setTimeout(type, letter[index - 1] === '<' ? 0 : 9); } else { byId('letterEnd').style.animation = 'rise .8s both'; byId('toGallery').classList.add('show'); } }; type(); });
byId('toGallery').addEventListener('click', () => goTo('gallery'));

function renderGallery() { byId('galleryGrid').innerHTML = memories.map((memory, index) => `<article class="memory" data-index="${index}"><img src="${memory.image}" alt="${memory.label || 'A memory'}" loading="lazy"><p>${memory.caption}</p></article>`).join(''); document.querySelectorAll('.memory').forEach(card => card.addEventListener('click', () => { const memory = memories[Number(card.dataset.index)]; openModal(`<img src="${memory.image}" alt="${memory.label || 'Memory'}"><p class="modal-caption">${memory.caption}</p>`); })); }
byId('unlockGallery').addEventListener('click', () => { byId('galleryLock').classList.add('hidden'); document.querySelector('.gallery-content').classList.remove('hidden'); renderGallery(); });
byId('toVideo').addEventListener('click', () => goTo('video'));
function renderVideos() { byId('videoGrid').innerHTML = videos.map((video, index) => `<article class="video-card" data-index="${index}"><img src="${video.thumbnail}" alt="${video.title}" loading="lazy"><div><span class="play">▶</span><h3>${video.title}</h3></div></article>`).join(''); document.querySelectorAll('.video-card').forEach(card => card.addEventListener('click', () => { const video = videos[Number(card.dataset.index)]; openModal(`<video src="${video.video}" poster="${video.thumbnail}" controls autoplay playsinline></video><p class="modal-caption">${video.title}</p>`); })); }
byId('watchVideos').addEventListener('click', () => { byId('videoLock').classList.add('hidden'); document.querySelector('.video-content').classList.remove('hidden'); renderVideos(); });
byId('toQuiz').addEventListener('click', () => { goTo('quiz'); showQuestion(); });

const questions = [{ text: 'Who irritates the other one more? 😂', answers: ['Kuku 😌', 'Obviously Me 😭'], result: 'Wrong answer... it\'s obviously BOTH OF US 😂❤️' }, { text: 'Who eats more food? 👀', answers: ['Kuku 🍔', 'Definitely Kuku 🍕😂'], result: 'Exactly what I expected 😂' }, { text: 'Who is more annoying? 😭', answers: ['Kuku', 'Kuku Again'], result: 'Finally, you accepted the truth 😂❤️' }]; let questionIndex = 0;
function showQuestion() { const question = questions[questionIndex]; byId('questionCount').textContent = `QUESTION ${questionIndex + 1} / ${questions.length}`; byId('questionText').textContent = question.text; byId('quizResult').textContent = ''; byId('answers').innerHTML = question.answers.map(answer => `<button class="answer">${answer}</button>`).join(''); document.querySelectorAll('.answer').forEach(answer => answer.addEventListener('click', () => { byId('quizResult').textContent = question.result; if (questionIndex < questions.length - 1) { questionIndex++; setTimeout(showQuestion, 1100); } else { setTimeout(() => { byId('questionText').textContent = 'Congratulations Kuku 🎉'; byId('quizResult').textContent = 'You officially know absolutely nothing 😂❤️'; byId('answers').innerHTML = ''; byId('toQuiz'); const next = document.createElement('button'); next.className = 'outline-button'; next.textContent = 'Open the gifts →'; next.onclick = () => goTo('gifts'); byId('answers').appendChild(next); }, 1100); } })); }

function renderGifts() { byId('giftGrid').innerHTML = surprises.map((gift, index) => `<button class="gift ${index === 4 ? 'locked' : ''}" data-index="${index}" ${index === 4 ? 'aria-label="Locked final gift"' : ''}><span class="gift-box">${index === 4 ? '🔒' : '🎁'}</span><small>${gift.title}</small></button>`).join(''); document.querySelectorAll('.gift').forEach(gift => gift.addEventListener('click', () => { const index = Number(gift.dataset.index); const item = surprises[index]; if (index === 4) { if (document.querySelectorAll('.gift.opened').length < 4) { showToast('Open the other four gifts first ✨'); return; } gift.classList.remove('locked'); gift.querySelector('.gift-box').textContent = '🎀'; showToast('The final gift is ready when you are.'); byId('toEmotional').classList.remove('hidden'); return; } gift.classList.add('opened'); if (item.type === 'image') openModal(`<img src="${item.content}" alt="${item.title}"><p class="modal-caption">${item.caption}</p>`); else showToast(item.content.replace('\\n', ' ')); if (document.querySelectorAll('.gift.opened').length >= 4) byId('toEmotional').classList.remove('hidden'); })); }
renderGifts(); byId('toEmotional').addEventListener('click', () => { goTo('emotional'); playEmotional(); });
function playEmotional() { const lines = ['Life changes...', 'People grow up...', 'Priorities change...', 'Places change...', 'Everything changes...', 'But some relationships remain forever...', '❤️ BROTHER & SISTER ❤️', 'No matter how much we fight...', 'No matter how far we are...', 'No matter how busy life becomes...', `You will always be my brother, ${name}. ❤️`]; byId('emotionLines').innerHTML = lines.map((line, index) => `<p class="${index === 5 || index === 6 || index === 10 ? 'bold' : ''} ${index === 6 ? 'script' : ''}" style="animation-delay:${index * .55}s">${line}</p>`).join(''); setTimeout(() => byId('toRakhi').classList.remove('hidden'), lines.length * 550 + 850); }
byId('toRakhi').addEventListener('click', () => goTo('rakhi')); byId('tieRakhi').addEventListener('click', () => { byId('tieRakhi').classList.add('tied'); byId('tiedMessage').classList.remove('hidden'); showToast('A promise, tied with love ✨'); }); byId('toFinal').addEventListener('click', () => goTo('finalGate'));
byId('openFinal').addEventListener('click', () => { renderFinalPhotos(); goTo('finale'); startMusic(); });
function renderFinalPhotos() { byId('finalPhotos').innerHTML = memories.map(memory => `<img src="${memory.image}" alt="">`).join(''); }
byId('relive').addEventListener('click', () => { questionIndex = 0; document.querySelector('#letterCard').classList.remove('show'); document.querySelector('#toGallery').classList.remove('show'); byId('tieRakhi').classList.remove('tied'); byId('tiedMessage').classList.add('hidden'); byId('galleryLock').classList.remove('hidden'); document.querySelector('.gallery-content').classList.add('hidden'); byId('videoLock').classList.remove('hidden'); document.querySelector('.video-content').classList.add('hidden'); document.querySelectorAll('.gift').forEach((gift, index) => { gift.classList.toggle('locked', index === 4); gift.classList.remove('opened'); gift.querySelector('.gift-box').textContent = index === 4 ? '🔒' : '🎁'; }); byId('toEmotional').classList.add('hidden'); goTo('opening'); });
