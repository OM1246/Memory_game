document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // SOUND EFFECTS SYSTEM (Web Audio API)
  // ==========================================
  class SoundManager {
    constructor() {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.isMuted = localStorage.getItem('soundMuted') === 'true';
      this.updateSoundIcon();
    }

    playTone(frequency, duration, type = 'sine') {
      if (this.isMuted) return;
      
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    }

    flip() {
      this.playTone(400, 0.1, 'sine');
    }

    match() {
      // Ascending chime
      this.playTone(523, 0.15, 'sine'); // C
      setTimeout(() => this.playTone(659, 0.15, 'sine'), 100); // E
      setTimeout(() => this.playTone(784, 0.2, 'sine'), 200); // G
    }

    mismatch() {
      // Descending tone
      this.playTone(400, 0.15, 'square');
      setTimeout(() => this.playTone(300, 0.2, 'square'), 100);
    }

    victory() {
      // Victory fanfare
      const notes = [523, 659, 784, 1047]; // C, E, G, C
      notes.forEach((note, i) => {
        setTimeout(() => this.playTone(note, 0.3, 'sine'), i * 150);
      });
    }

    click() {
      this.playTone(800, 0.05, 'sine');
    }

    toggle() {
      this.isMuted = !this.isMuted;
      localStorage.setItem('soundMuted', this.isMuted);
      this.updateSoundIcon();
      if (!this.isMuted) this.click();
    }

    updateSoundIcon() {
      const soundToggle = document.querySelector('#soundToggle');
      const icon = soundToggle.querySelector('i');
      if (this.isMuted) {
        icon.className = 'fas fa-volume-mute';
        soundToggle.classList.add('muted');
      } else {
        icon.className = 'fas fa-volume-up';
        soundToggle.classList.remove('muted');
      }
    }
  }

  const soundManager = new SoundManager();

  // ==========================================
  // THEME SYSTEM
  // ==========================================
  class ThemeManager {
    constructor() {
      this.currentTheme = localStorage.getItem('theme') || 'cosmic';
      this.applyTheme(this.currentTheme);
    }

    applyTheme(theme) {
      document.body.setAttribute('data-theme', theme);
      this.currentTheme = theme;
      localStorage.setItem('theme', theme);
      
      // Update active theme button
      document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.theme === theme) {
          btn.classList.add('active');
        }
      });
    }

    setTheme(theme) {
      this.applyTheme(theme);
      soundManager.click();
    }
  }

  const themeManager = new ThemeManager();

  // ==========================================
  // HIGH SCORES SYSTEM
  // ==========================================
  class HighScoresManager {
    constructor() {
      this.scores = this.loadScores();
    }

    loadScores() {
      const saved = localStorage.getItem('highScores');
      return saved ? JSON.parse(saved) : {
        easy: [],
        medium: [],
        hard: []
      };
    }

    saveScores() {
      localStorage.setItem('highScores', JSON.stringify(this.scores));
    }

    addScore(difficulty, name, moves, time) {
      const score = {
        name: name || 'Anonymous',
        moves,
        time,
        date: new Date().toISOString().split('T')[0]
      };

      this.scores[difficulty].push(score);
      this.scores[difficulty].sort((a, b) => {
        // Sort by time first, then by moves
        if (a.time !== b.time) return a.time - b.time;
        return a.moves - b.moves;
      });
      
      // Keep only top 5
      this.scores[difficulty] = this.scores[difficulty].slice(0, 5);
      this.saveScores();
    }

    getScores(difficulty) {
      return this.scores[difficulty] || [];
    }

    clearScores(difficulty = null) {
      if (difficulty) {
        this.scores[difficulty] = [];
      } else {
        this.scores = { easy: [], medium: [], hard: [] };
      }
      this.saveScores();
    }

    isHighScore(difficulty, time) {
      const scores = this.scores[difficulty];
      return scores.length < 5 || time < scores[scores.length - 1].time;
    }
  }

  const highScoresManager = new HighScoresManager();

  // ==========================================
  // GAME CONFIGURATION
  // ==========================================
  const DIFFICULTY_CONFIG = {
    easy: {
      gridClass: 'easy',
      pairs: 6,
      cards: [
        { name: 'fries', img: 'images/fries.png' },
        { name: 'cheeseburger', img: 'images/cheeseburger.png' },
        { name: 'ice-cream', img: 'images/ice-cream.png' },
        { name: 'pizza', img: 'images/pizza.png' },
        { name: 'milkshake', img: 'images/milkshake.png' },
        { name: 'hotdog', img: 'images/hotdog.png' }
      ]
    },
    medium: {
      gridClass: 'medium',
      pairs: 8,
      cards: [
        { name: 'fries', img: 'images/fries.png' },
        { name: 'cheeseburger', img: 'images/cheeseburger.png' },
        { name: 'ice-cream', img: 'images/ice-cream.png' },
        { name: 'pizza', img: 'images/pizza.png' },
        { name: 'milkshake', img: 'images/milkshake.png' },
        { name: 'hotdog', img: 'images/hotdog.png' },
        { name: '🍩', img: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🍩</text></svg>' },
        { name: '🍪', img: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🍪</text></svg>' }
      ]
    },
    hard: {
      gridClass: 'hard',
      pairs: 12,
      cards: [
        { name: 'fries', img: 'images/fries.png' },
        { name: 'cheeseburger', img: 'images/cheeseburger.png' },
        { name: 'ice-cream', img: 'images/ice-cream.png' },
        { name: 'pizza', img: 'images/pizza.png' },
        { name: 'milkshake', img: 'images/milkshake.png' },
        { name: 'hotdog', img: 'images/hotdog.png' },
        { name: '🍩', img: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🍩</text></svg>' },
        { name: '🍪', img: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🍪</text></svg>' },
        { name: '🍰', img: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🍰</text></svg>' },
        { name: '🧁', img: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🧁</text></svg>' },
        { name: '🥤', img: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🥤</text></svg>' },
        { name: '🌮', img: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🌮</text></svg>' }
      ]
    }
  };

  // ==========================================
  // DOM ELEMENTS
  // ==========================================
  const grid = document.querySelector('#gameGrid');
  const resultDisplay = document.querySelector('#result');
  const movesDisplay = document.querySelector('#moves');
  const timerDisplay = document.querySelector('#timer');
  const restartBtn = document.querySelector('#restartBtn');
  const difficultyBadge = document.querySelector('#currentDifficulty');
  
  // Modals
  const gameModal = document.querySelector('#gameModal');
  const settingsModal = document.querySelector('#settingsModal');
  const highScoresModal = document.querySelector('#highScoresModal');
  
  // Modal elements
  const modalIcon = document.querySelector('#modalIcon');
  const modalTitle = document.querySelector('#modalTitle');
  const modalMessage = document.querySelector('#modalMessage');
  const modalBtn = document.querySelector('#modalBtn');
  const nameInputContainer = document.querySelector('#nameInputContainer');
  const playerNameInput = document.querySelector('#playerNameInput');
  
  // Buttons
  const settingsBtn = document.querySelector('#settingsBtn');
  const highScoresBtn = document.querySelector('#highScoresBtn');
  const soundToggle = document.querySelector('#soundToggle');
  const closeSettings = document.querySelector('#closeSettings');
  const closeHighScores = document.querySelector('#closeHighScores');
  const clearScoresBtn = document.querySelector('#clearScores');
  
  const particlesContainer = document.querySelector('#particles');

  // ==========================================
  // GAME STATE
  // ==========================================
  let currentDifficulty = localStorage.getItem('difficulty') || 'easy';
  let cardArray = [];
  let cardsChosen = [];
  let cardsChosenId = [];
  let cardsWon = [];
  let moves = 0;
  let seconds = 0;
  let timerInterval = null;
  let isProcessing = false;
  let isVictory = false;

  // ==========================================
  // TIMER FUNCTIONALITY
  // ==========================================
  function startTimer() {
    if (timerInterval) return;
    
    timerInterval = setInterval(() => {
      seconds++;
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      timerDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function resetTimer() {
    stopTimer();
    seconds = 0;
    timerDisplay.textContent = '0:00';
  }

  // ==========================================
  // MODAL FUNCTIONALITY
  // ==========================================
  function showModal(type, title, message, showNameInput = false) {
    modalIcon.className = 'modal-icon ' + type;
    
    const icons = {
      success: '✓',
      error: '✗',
      warning: '⚠',
      victory: '🎉'
    };
    modalIcon.textContent = icons[type] || '!';
    
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    
    if (showNameInput) {
      nameInputContainer.style.display = 'block';
      playerNameInput.value = '';
      playerNameInput.focus();
    } else {
      nameInputContainer.style.display = 'none';
    }
    
    gameModal.classList.add('show');
  }

  function hideModal() {
    gameModal.classList.remove('show');
    nameInputContainer.style.display = 'none';
    
    // If victory modal was closed and name was entered, save score
    if (isVictory && playerNameInput.value.trim()) {
      const name = playerNameInput.value.trim();
      highScoresManager.addScore(currentDifficulty, name, moves, seconds);
      isVictory = false;
    }
  }

  modalBtn.addEventListener('click', () => {
    soundManager.click();
    hideModal();
  });
  
  gameModal.addEventListener('click', (e) => {
    if (e.target === gameModal) hideModal();
  });

  // ==========================================
  // PARTICLE EFFECTS
  // ==========================================
  function createParticles() {
    const colors = [
      'hsl(280, 80%, 60%)',
      'hsl(200, 80%, 60%)',
      'hsl(140, 70%, 55%)',
      'hsl(45, 90%, 60%)',
      'hsl(320, 80%, 60%)'
    ];

    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDelay = Math.random() * 0.5 + 's';
        particlesContainer.appendChild(particle);

        setTimeout(() => particle.remove(), 3000);
      }, i * 30);
    }
  }

  // ==========================================
  // BOARD CREATION
  // ==========================================
  function createBoard() {
    grid.innerHTML = '';
    
    // Set grid class based on difficulty
    grid.className = 'grid ' + DIFFICULTY_CONFIG[currentDifficulty].gridClass;
    
    for (let i = 0; i < cardArray.length; i++) {
      const card = document.createElement('img');
      card.setAttribute('src', 'images/blank.png');
      card.setAttribute('data-id', i);
      card.setAttribute('alt', 'Memory card');
      card.addEventListener('click', flipCard);
      grid.appendChild(card);
    }
  }

  // ==========================================
  // CARD FLIP LOGIC
  // ==========================================
  function flipCard() {
    if (isProcessing) return;
    
    const cardId = this.getAttribute('data-id');
    
    if (cardsChosenId.includes(cardId)) return;
    if (this.classList.contains('matched')) return;

    // Start timer on first move
    if (moves === 0 && cardsWon.length === 0) {
      startTimer();
    }

    // Play flip sound
    soundManager.flip();

    // Add flip animation
    this.classList.add('flip');
    
    // Flip the card
    cardsChosen.push(cardArray[cardId].name);
    cardsChosenId.push(cardId);
    this.setAttribute('src', cardArray[cardId].img);

    if (cardsChosen.length === 2) {
      isProcessing = true;
      moves++;
      movesDisplay.textContent = moves;
      setTimeout(checkForMatch, 800);
    }
  }

  // ==========================================
  // MATCH CHECKING
  // ==========================================
  function checkForMatch() {
    const cards = document.querySelectorAll('.grid img');
    const optionOneId = cardsChosenId[0];
    const optionTwoId = cardsChosenId[1];

    // Same card clicked twice
    if (optionOneId === optionTwoId) {
      cards[optionOneId].setAttribute('src', 'images/blank.png');
      cards[optionOneId].classList.remove('flip');
      soundManager.mismatch();
      showModal('warning', 'Same Card!', 'You clicked the same card twice. Try again!');
    }
    // Match found
    else if (cardsChosen[0] === cardsChosen[1]) {
      soundManager.match();
      cards[optionOneId].classList.add('match', 'matched');
      cards[optionTwoId].classList.add('match', 'matched');
      cards[optionOneId].setAttribute('src', 'images/white.png');
      cards[optionTwoId].setAttribute('src', 'images/white.png');
      cards[optionOneId].removeEventListener('click', flipCard);
      cards[optionTwoId].removeEventListener('click', flipCard);
      cardsWon.push(cardsChosen);
      
      setTimeout(() => {
        cards[optionOneId].classList.remove('match');
        cards[optionTwoId].classList.remove('match');
      }, 600);
    }
    // No match
    else {
      soundManager.mismatch();
      cards[optionOneId].classList.add('shake');
      cards[optionTwoId].classList.add('shake');
      
      setTimeout(() => {
        cards[optionOneId].setAttribute('src', 'images/blank.png');
        cards[optionTwoId].setAttribute('src', 'images/blank.png');
        cards[optionOneId].classList.remove('flip', 'shake');
        cards[optionTwoId].classList.remove('flip', 'shake');
      }, 500);
    }

    cardsChosen = [];
    cardsChosenId = [];
    isProcessing = false;

    resultDisplay.textContent = cardsWon.length;

    // Check for game completion
    if (cardsWon.length === DIFFICULTY_CONFIG[currentDifficulty].pairs) {
      stopTimer();
      soundManager.victory();
      
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      const timeString = `${mins}:${secs.toString().padStart(2, '0')}`;
      
      setTimeout(() => {
        createParticles();
        
        // Check if it's a high score
        const isHigh = highScoresManager.isHighScore(currentDifficulty, seconds);
        isVictory = true;
        
        showModal(
          'victory',
          'Congratulations! 🎊',
          `You found all matches in ${moves} moves and ${timeString}!${isHigh ? '\n\nNew high score! Enter your name:' : ''}`,
          isHigh
        );
      }, 600);
    }
  }

  // ==========================================
  // GAME INITIALIZATION
  // ==========================================
  function initGame() {
    // Reset game state
    cardsChosen = [];
    cardsChosenId = [];
    cardsWon = [];
    moves = 0;
    isProcessing = false;
    isVictory = false;

    // Reset displays
    resultDisplay.textContent = '0';
    movesDisplay.textContent = '0';
    resetTimer();

    // Create card array based on difficulty
    const config = DIFFICULTY_CONFIG[currentDifficulty];
    cardArray = [];
    
    // Duplicate cards for pairs
    config.cards.forEach(card => {
      cardArray.push(card);
      cardArray.push({ ...card });
    });

    // Shuffle cards
    cardArray.sort(() => 0.5 - Math.random());

    // Update difficulty badge
    difficultyBadge.textContent = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);

    // Create board
    createBoard();
  }

  // ==========================================
  // DIFFICULTY CHANGE
  // ==========================================
  function changeDifficulty(difficulty) {
    currentDifficulty = difficulty;
    localStorage.setItem('difficulty', difficulty);
    
    // Update radio buttons
    document.querySelectorAll('input[name="difficulty"]').forEach(radio => {
      radio.checked = radio.value === difficulty;
    });
    
    soundManager.click();
    initGame();
  }

  // ==========================================
  // SETTINGS MODAL
  // ==========================================
  settingsBtn.addEventListener('click', () => {
    soundManager.click();
    settingsModal.classList.add('show');
  });

  closeSettings.addEventListener('click', () => {
    soundManager.click();
    settingsModal.classList.remove('show');
  });

  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
      settingsModal.classList.remove('show');
    }
  });

  // Difficulty radio buttons
  document.querySelectorAll('input[name="difficulty"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      changeDifficulty(e.target.value);
      settingsModal.classList.remove('show');
    });
  });

  // Theme buttons
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      themeManager.setTheme(btn.dataset.theme);
    });
  });

  // Sound toggle
  soundToggle.addEventListener('click', () => {
    soundManager.toggle();
  });

  // ==========================================
  // HIGH SCORES MODAL
  // ==========================================
  let currentScoreTab = 'easy';

  function displayScores(difficulty) {
    const container = document.querySelector('#scoresContainer');
    const scores = highScoresManager.getScores(difficulty);
    
    if (scores.length === 0) {
      container.innerHTML = '<div class="no-scores">No high scores yet. Be the first!</div>';
      return;
    }

    const table = document.createElement('table');
    table.className = 'scores-table';
    
    table.innerHTML = `
      <thead>
        <tr>
          <th>Rank</th>
          <th>Name</th>
          <th>Moves</th>
          <th>Time</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        ${scores.map((score, index) => {
          const mins = Math.floor(score.time / 60);
          const secs = score.time % 60;
          const timeString = `${mins}:${secs.toString().padStart(2, '0')}`;
          
          return `
            <tr>
              <td class="rank-cell">#${index + 1}</td>
              <td>${score.name}</td>
              <td>${score.moves}</td>
              <td>${timeString}</td>
              <td>${score.date}</td>
            </tr>
          `;
        }).join('')}
      </tbody>
    `;
    
    container.innerHTML = '';
    container.appendChild(table);
  }

  highScoresBtn.addEventListener('click', () => {
    soundManager.click();
    displayScores(currentScoreTab);
    highScoresModal.classList.add('show');
  });

  closeHighScores.addEventListener('click', () => {
    soundManager.click();
    highScoresModal.classList.remove('show');
  });

  highScoresModal.addEventListener('click', (e) => {
    if (e.target === highScoresModal) {
      highScoresModal.classList.remove('show');
    }
  });

  // Tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      soundManager.click();
      currentScoreTab = btn.dataset.difficulty;
      
      // Update active tab
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      displayScores(currentScoreTab);
    });
  });

  // Clear scores
  clearScoresBtn.addEventListener('click', () => {
    if (confirm(`Clear all ${currentScoreTab} high scores?`)) {
      soundManager.click();
      highScoresManager.clearScores(currentScoreTab);
      displayScores(currentScoreTab);
    }
  });

  // ==========================================
  // RESTART GAME
  // ==========================================
  restartBtn.addEventListener('click', () => {
    soundManager.click();
    initGame();
  });

  // ==========================================
  // INITIALIZE ON LOAD
  // ==========================================
  // Set initial difficulty radio
  document.querySelector(`input[value="${currentDifficulty}"]`).checked = true;
  
  // Initialize game
  initGame();
});
