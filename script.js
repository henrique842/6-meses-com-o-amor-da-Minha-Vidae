document.addEventListener('DOMContentLoaded', () => {
  const pietraCard = document.getElementById('pietraCard');
  const henriqueCard = document.getElementById('henriqueCard');
  const pietraArrow = document.getElementById('pietraArrow');
  const henriqueArrow = document.getElementById('henriqueArrow');

  const pietraImg = document.getElementById('pietraImg');
  const henriqueImg = document.getElementById('henriqueImg');
  const pietraFallback = document.getElementById('pietraFallback');
  const henriqueFallback = document.getElementById('henriqueFallback');

  const speakerTag = document.getElementById('speakerTag');
  const dialogueText = document.getElementById('dialogueText');
  const statusPrompt = document.getElementById('statusPrompt');
  const centerEmblem = document.getElementById('centerEmblem');
  const replayBtn = document.getElementById('replayBtn');
  const nextCursor = document.getElementById('nextCursor');

  const starsContainer = document.getElementById('starsContainer');
  const particlesContainer = document.getElementById('particlesContainer');

  // Elementos do botão surpresa no canto direito
  const openSurpriseBtn = document.getElementById('openSurpriseBtn');
  const surpriseModal = document.getElementById('surpriseModal');
  const closeSurpriseBtn = document.getElementById('closeSurpriseBtn');
  const couplePhotoImg = document.getElementById('couplePhotoImg');
  const couplePhotoFallback = document.getElementById('couplePhotoFallback');
  const changePhotoBtn = document.getElementById('changePhotoBtn');
  const coupleFileInput = document.getElementById('coupleFileInput');

  let step = 0;
  let isTyping = false;
  let typingInterval = null;
  let audioCtx = null;

  const PIETRA_LINE = 'Amor, por que você me ama?';
  const HENRIQUE_LINE =
    'Por que te amo, eu não sei\n' +
    'Mas quero te amar cada vez mais\n' +
    'O que na vida ninguém fez\n' +
    'Você fez em menos de um mês';

  // --- ÁUDIO 8-BIT SINTETIZADO ---
  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playBeep(freq = 520, duration = 0.05, type = 'square', volume = 0.04) {
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  function playVictoryJingle() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((note, index) => {
      setTimeout(() => {
        playBeep(note, 0.14, 'square', 0.06);
      }, index * 110);
    });
  }

  // --- EFEITO DE DIGITAÇÃO ---
  function typeWriter(text, voicePitch, onComplete) {
    clearInterval(typingInterval);
    isTyping = true;
    dialogueText.textContent = '';
    nextCursor.classList.add('hidden');

    let index = 0;
    typingInterval = setInterval(() => {
      const char = text.charAt(index);
      dialogueText.textContent += char;

      if (char !== ' ' && char !== '\n' && index % 2 === 0) {
        playBeep(voicePitch + Math.random() * 40, 0.04, 'square', 0.03);
      }

      index++;
      if (index >= text.length) {
        clearInterval(typingInterval);
        isTyping = false;
        if (onComplete) onComplete();
      }
    }, 42);
  }

  // --- CORAÇÕES SUBINDO ---
  function spawnHearts(amount = 18) {
    for (let i = 0; i < amount; i++) {
      setTimeout(() => {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = '♥';
        heart.style.left = `${10 + Math.random() * 80}%`;
        heart.style.bottom = `${25 + Math.random() * 25}%`;
        heart.style.fontSize = `${14 + Math.floor(Math.random() * 16)}px`;
        particlesContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 2600);
      }, i * 110);
    }
  }

  // --- ESTRELAS NO CÉU ---
  function createStars() {
    for (let i = 0; i < 28; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 65}%`;
      star.style.animationDelay = `${Math.random() * 1.5}s`;
      starsContainer.appendChild(star);
    }
  }

  // --- BOTÃO SURPRESA NO CANTO DIREITO ---
  openSurpriseBtn.addEventListener('click', () => {
    surpriseModal.classList.remove('hidden');
    playVictoryJingle();
    spawnHearts(20);
  });

  closeSurpriseBtn.addEventListener('click', () => {
    surpriseModal.classList.add('hidden');
    playBeep(440, 0.07);
  });

  surpriseModal.addEventListener('click', (e) => {
    if (e.target === surpriseModal) {
      surpriseModal.classList.add('hidden');
    }
  });

  couplePhotoImg.addEventListener('error', () => {
    couplePhotoImg.hidden = true;
    couplePhotoFallback.hidden = false;
  });

  changePhotoBtn.addEventListener('click', () => {
    coupleFileInput.click();
  });

  coupleFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      couplePhotoImg.src = URL.createObjectURL(file);
      couplePhotoImg.hidden = false;
      couplePhotoFallback.hidden = true;
      playVictoryJingle();
    }
  });

  // --- INTERAÇÃO COM OS PERSONAGENS ---
  pietraCard.addEventListener('click', () => {
    if (isTyping || step !== 0) return;

    step = 1;
    playBeep(780, 0.08);
    spawnHearts(8);

    pietraCard.classList.remove('active-target');
    pietraCard.classList.add('speaking');
    pietraArrow.classList.add('hidden');

    speakerTag.textContent = 'PIETRA';
    speakerTag.className = 'speaker-tag';
    statusPrompt.textContent = 'OUVINDO PIETRA...';

    typeWriter(PIETRA_LINE, 620, () => {
      pietraCard.classList.remove('speaking');
      henriqueCard.classList.add('active-target');
      henriqueArrow.classList.remove('hidden');
      nextCursor.classList.remove('hidden');
      statusPrompt.textContent = 'CLIQUE NO HENRIQUE';
    });
  });

  henriqueCard.addEventListener('click', () => {
    if (isTyping) return;

    if (step === 0) {
      playBeep(220, 0.12, 'sawtooth', 0.04);
      statusPrompt.textContent = 'CLIQUE NA PIETRA 1º!';
      return;
    }

    if (step !== 1) return;

    step = 2;
    playBeep(520, 0.08);

    henriqueCard.classList.remove('active-target');
    henriqueCard.classList.add('speaking');
    henriqueArrow.classList.add('hidden');
    nextCursor.classList.add('hidden');

    speakerTag.textContent = 'HENRIQUE';
    speakerTag.className = 'speaker-tag henrique';
    statusPrompt.textContent = 'RESPOSTA DO CORAÇÃO';

    typeWriter(HENRIQUE_LINE, 360, () => {
      henriqueCard.classList.remove('speaking');
      centerEmblem.classList.add('love-burst');
      statusPrompt.textContent = 'STAGE CLEAR ♥ 100%';
      replayBtn.classList.remove('hidden');
      spawnHearts(26);
      playVictoryJingle();
    });
  });

  replayBtn.addEventListener('click', () => {
    clearInterval(typingInterval);
    isTyping = false;
    step = 0;

    pietraCard.classList.add('active-target');
    pietraCard.classList.remove('speaking');
    pietraArrow.classList.remove('hidden');

    henriqueCard.classList.remove('active-target', 'speaking');
    henriqueArrow.classList.add('hidden');
    centerEmblem.classList.remove('love-burst');
    replayBtn.classList.add('hidden');
    nextCursor.classList.add('hidden');

    speakerTag.textContent = 'SISTEMA';
    speakerTag.className = 'speaker-tag system';
    dialogueText.textContent = 'Clique na PIETRA para iniciar a história...';
    statusPrompt.textContent = 'CLIQUE NA PIETRA';
    playBeep(600, 0.08);
  });

  // --- FALLBACK PIXEL ART CASO AS FOTOS NÃO SEJAM ENCONTRADAS ---
  function drawPixelPortrait(canvas, isGirl) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#3b1d82';
    ctx.fillRect(0, 0, 160, 160);
    ctx.fillStyle = '#6d28d9';
    ctx.fillRect(0, 90, 160, 70);

    ctx.fillStyle = '#ff2e88';
    ctx.fillRect(18, 28, 12, 10);
    ctx.fillRect(128, 22, 14, 12);

    ctx.fillStyle = '#1f100b';
    if (isGirl) {
      ctx.fillRect(36, 26, 88, 124);
    } else {
      ctx.fillRect(46, 24, 68, 42);
    }

    ctx.fillStyle = '#e58e49';
    ctx.fillRect(64, 104, 32, 30);
    ctx.fillRect(50, 44, 60, 64);

    ctx.fillStyle = '#111118';
    ctx.fillRect(28, 130, 104, 30);
    if (!isGirl) {
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(28, 130, 22, 30);
      ctx.fillRect(110, 130, 22, 30);
    }

    ctx.fillStyle = '#111';
    ctx.fillRect(60, 66, 12, 8);
    ctx.fillRect(88, 66, 12, 8);

    if (isGirl) {
      ctx.fillStyle = '#ff5c7c';
      ctx.fillRect(56, 80, 12, 6);
      ctx.fillRect(92, 80, 12, 6);
    }

    ctx.fillStyle = '#8c3b1e';
    ctx.fillRect(72, 90, 16, 5);
  }

  pietraImg.addEventListener('error', () => {
    pietraImg.hidden = true;
    pietraFallback.hidden = false;
    drawPixelPortrait(pietraFallback, true);
  });

  henriqueImg.addEventListener('error', () => {
    henriqueImg.hidden = true;
    henriqueFallback.hidden = false;
    drawPixelPortrait(henriqueFallback, false);
  });

  createStars();
});