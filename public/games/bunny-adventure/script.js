      let gameData = [
        { letter: "أ", options: [
          { icon: "🍍", label: "أناناس", correct: true },
          { icon: "⚽", label: "كرة", correct: false },
          { icon: "🐱", label: "قطة", correct: false }
        ]},
        { letter: "ب", options: [
          { icon: "🦆", label: "بطة", correct: true },
          { icon: "🍌", label: "موز", correct: false },
          { icon: "🐘", label: "فيل", correct: false }
        ]},
        { letter: "ت", options: [
          { icon: "🫐", label: "توت", correct: true },
          { icon: "🍇", label: "عنب", correct: false },
          { icon: "🐶", label: "كلب", correct: false }
        ]},
        { letter: "ث", options: [
          { icon: "🦊", label: "ثعلب", correct: true },
          { icon: "🍊", label: "برتقال", correct: false },
          { icon: "🐸", label: "ضفدع", correct: false }
        ]},
        { letter: "ج", options: [
          { icon: "🐪", label: "جمل", correct: true },
          { icon: "🐍", label: "ثعبان", correct: false },
          { icon: "🍏", label: "تفاح", correct: false }
        ]},
        { letter: "ح", options: [
          { icon: "🥒", label: "خيار", correct: false },
          { icon: "🍯", label: "عسل", correct: false },
          { icon: "🐟", label: "حوت", correct: true }
        ]},
        { letter: "خ", options: [
          { icon: "🐦", label: "عصفور", correct: false },
          { icon: "🐑", label: "خروف", correct: true },
          { icon: "🌸", label: "زهرة", correct: false }
        ]},
        { letter: "د", options: [
          { icon: "🐻", label: "دب", correct: true },
          { icon: "🐠", label: "سمكة", correct: false },
          { icon: "🍒", label: "كرز", correct: false }
        ]},
        { letter: "ذ", options: [
          { icon: "🦓", label: "حمار وحشي", correct: false },
          { icon: "🦒", label: "زرافة", correct: false },
          { icon: "🐺", label: "ذئب", correct: true }
        ]},
        { letter: "ر", options: [
          { icon: "👨", label: "رجل", correct: true },
          { icon: "🐇", label: "أرنب", correct: false },
          { icon: "🍞", label: "خبز", correct: false }
        ]},
        { letter: "ز", options: [
          { icon: "🚗", label: "سيارة", correct: false },
          { icon: "🦒", label: "زرافة", correct: true },
          { icon: "🍋", label: "ليمون", correct: false }
        ]},
        { letter: "س", options: [
          { icon: "🐟", label: "سمكة", correct: true },
          { icon: "🍉", label: "بطيخ", correct: false },
          { icon: "🌞", label: "شمس", correct: false }
        ]},
        { letter: "ش", options: [
          { icon: "🌳", label: "شجرة", correct: true },
          { icon: "🌻", label: "زهرة", correct: false },
          { icon: "🍪", label: "بسكويت", correct: false }
        ]},
        { letter: "ص", options: [
          { icon: "🦒", label: "زرافة", correct: false },
          { icon: "🦅", label: "صقر", correct: true },
          { icon: "🍕", label: "بيتزا", correct: false }
        ]},
        { letter: "ض", options: [
          { icon: "🦷", label: "ضرس", correct: true },
          { icon: "🐍", label: "ثعبان", correct: false },
          { icon: "🌙", label: "قمر", correct: false }
        ]},
        { letter: "ط", options: [
          { icon: "🐸", label: "ضفدع", correct: false },
          { icon: "🐢", label: "سلحفاة", correct: false },
          { icon: "🐦", label: "طائر", correct: true }
        ]},
        { letter: "ظ", options: [
          { icon: "☀️", label: "شمس", correct: false },
          { icon: "🪆", label: "دمية", correct: false },
          { icon: "✉️", label: "ظرف", correct: true }
        ]},
        { letter: "ع", options: [
          { icon: "🍇", label: "عنب", correct: true },
          { icon: "🍎", label: "تفاح", correct: false },
          { icon: "🐱", label: "قطة", correct: false }
        ]},
        { letter: "غ", options: [
          { icon: "☁️", label: "غيمة", correct: true },
          { icon: "🍄", label: "فطر", correct: false },
          { icon: "🌞", label: "شمس", correct: false }
        ]},
        { letter: "ف", options: [
          { icon: "🐘", label: "فيل", correct: true },
          { icon: "🐍", label: "ثعبان", correct: false },
          { icon: "🍇", label: "عنب", correct: false }
        ]},
        { letter: "ق", options: [
          { icon: "🐱", label: "قطة", correct: true },
          { icon: "🍒", label: "كرز", correct: false },
          { icon: "🦆", label: "بطة", correct: false }
        ]},
        { letter: "ك", options: [
          { icon: "🐕", label: "كلب", correct: true },
          { icon: "❤️", label: "قلب", correct: false },
          { icon: "🦋", label: "فراشة", correct: false }
        ]},
        { letter: "ل", options: [
          { icon: "🍋", label: "ليمون", correct: true },
          { icon: "🐔", label: "دجاجة", correct: false },
          { icon: "🌹", label: "وردة", correct: false }
        ]},
        { letter: "م", options: [
          { icon: "🐒", label: "قرد", correct: false },
          { icon: "🐄", label: "بقرة", correct: false },
          { icon: "🍌", label: "موز", correct: true }
        ]},
        { letter: "ن", options: [
          { icon: "🐸", label: "ضفدع", correct: false },
          { icon: "🐜", label: "نملة", correct: true },
          { icon: "🐕", label: "كلب", correct: false }
        ]},
        { letter: "ه", options: [
          { icon: "🖼️", label: "لوحة", correct: false },
          { icon: "🌙", label: "هلال", correct: true },
          { icon: "🦋", label: "فراشة", correct: false }
        ]},
        { letter: "و", options: [
          { icon: "🍉", label: "بطيخ", correct: false },
          { icon: "🐕", label: "كلب", correct: false },
          { icon: "🌹", label: "وردة", correct: true },
        ]},
        { letter: "ي", options: [
          { icon: "🍋", label: "ليمون", correct: false },
          { icon: "✋🏻", label: "يد", correct: true },
          { icon: "🐍", label: "ثعبان", correct: false }
        ]}
      ];

        let currentLevel = 0;
        let score = 0;
        let audioContext;
        let currentLetter = "";

        function shuffleArray(array) {
          for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
          }
          return array;
        }


        function startGame() {
            document.getElementById("start-screen").style.display = "none";
            document.getElementById("game-screen").style.display = "block";

            currentLevel = 0;
            score = 0;
            
            gameData = shuffleArray([...gameData]);

            updateScore();
            loadLevel();
        }

        function loadLevel() {
            if (currentLevel >= gameData.length) {
                endGame();
                return;
            }

            const level = gameData[currentLevel];
            currentLetter = level.letter;
            // document.getElementById("letter-display").textContent = level.letter;

            setTimeout(() => playLetterSound(), 500);

            const pathsContainer = document.getElementById("paths-container");
            pathsContainer.innerHTML = "";

            level.options.forEach((option) => {
                const pathWrapper = document.createElement("div");
                pathWrapper.className = "path-wrapper";

                pathWrapper.innerHTML = `
                    <div class="path-card" onclick="checkAnswer(${option.correct}, this)">
                        <div class="icon">${option.icon}</div>
                        <div class="label">${option.label}</div>
                    </div>
                    <div class="path-line"></div>
                `;

                pathsContainer.appendChild(pathWrapper);
            });

            setBunnyMood("idle");
        }

        function playLetterSound() {
            const soundPath = `sounds/${currentLetter}.mp3`;
            const audio = new Audio(soundPath);
            audio.play().catch(() => {
                // Fallback to Web Speech API
                if ('speechSynthesis' in window) {
                    const utterance = new SpeechSynthesisUtterance(currentLetter);
                    utterance.lang = 'ar-SA';
                    utterance.rate = 0.7;
                    utterance.pitch = 1.2;
                    window.speechSynthesis.speak(utterance);
                }
            });
        }

        function setBunnyMood(mood) {
            const bunny = document.getElementById("bunny-character");
            if (bunny) {
                bunny.src = `assets/bunny_${mood}.gif`;
            }
        }

        function checkAnswer(isCorrect, card) {
            const allCards = document.querySelectorAll(".path-card");
            allCards.forEach((c) => (c.onclick = null));

if (isCorrect) {
    card.classList.add("correct");
    score++;
    updateScore();
    playCorrectSound();
    showConfetti();

    moveBunnyToCard(card, () => {
        currentLevel++;
        loadLevel();
    });
} else {
    card.classList.add("wrong");
    playWrongSound();
    setBunnyMood("sad");

    setTimeout(() => {
        setBunnyMood("idle");
        card.classList.remove("wrong");
        allCards.forEach((c, index) => {
            c.onclick = () => checkAnswer(gameData[currentLevel].options[index].correct, c);
        });
    }, 800);
}

        }

function moveBunnyToCard(card, callback) {
    const wrapper = document.getElementById("bunny-wrapper");
    const bunny = document.getElementById("bunny-character");
    if (!wrapper || !bunny) return;

    const bunnyRect = wrapper.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    const bunnyCenterX = bunnyRect.left + bunnyRect.width / 2;
    const bunnyCenterY = bunnyRect.top + bunnyRect.height / 2;
    const cardCenterX = cardRect.left + cardRect.width / 2;
    const cardCenterY = cardRect.top + cardRect.height / 2;

    const dx = cardCenterX - bunnyCenterX;
    const dy = cardCenterY - bunnyCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Flip instantly — no spin
    bunny.style.transform = `scaleX(${dx < 0 ? -1 : 1})`;

    setBunnyMood("walk");

    const duration = Math.min(1500, Math.max(900, distance * 1.2));
    wrapper.style.transition = `transform ${duration}ms ease-in-out`;
    wrapper.style.transform = `translate(${dx}px, ${dy}px)`;

    setTimeout(() => {
        setBunnyMood("happy");
        showConfetti();

        // ✨ Transition to next level
        setTimeout(() => {
            showTransitionScreen(() => {
                wrapper.style.transition = "none";
                wrapper.style.transform = "translate(0, 0)";
                setBunnyMood("idle");
                callback?.();
            });
        }, 1000);
    }, duration);
}



        function updateScore() {
            document.getElementById("score-value").textContent = score;
        }

        function endGame() {
            document.getElementById("game-screen").style.display = "none";
            document.getElementById("end-screen").style.display = "flex";
            document.getElementById("final-score").textContent = score;
        }

        function restartGame() {
            document.getElementById("end-screen").style.display = "none";
            startGame();
        }

        function showConfetti() {
            const confettiContainer = document.getElementById("confetti");
            const colors = ["#ff6b9d", "#4ecdc4", "#ffe66d", "#a8e6cf", "#ff8b94"];

            for (let i = 0; i < 30; i++) {
                const confetti = document.createElement("div");
                confetti.className = "confetti-piece";
                confetti.style.left = Math.random() * 100 + "%";
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + "s";
                confettiContainer.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3000);
            }
        }

        const transitionMessages = [
            "أحسنت! استعد للمغامرة القادمة!",
            "ممتاز! الطريق التالي ينتظرك!",
            "واو! لقد اخترت الطريق الصحيح!",
            "مبروك! لنرى ما في المستوى التالي!",
            "رائع! استعد للتحدي القادم!",
            "أحسنت! لنواصل المغامرة!",
            "ممتاز! الطريق الجديد بانتظارك!",
            "واو! لقد فعلتها مرة أخرى!",
            "مبروك! لنكتشف ما في الطريق التالي!",
        ];

        function showTransitionScreen(onFinish) {
            // const level = gameData[currentLevel];
            // currentLetter = level.letter;

            let overlay = document.createElement("div");
            overlay.id = "transition-screen";
            overlay.style.position = "fixed";
            overlay.style.top = 0;
            overlay.style.left = 0;
            overlay.style.width = "100%";
            overlay.style.height = "100%";
            overlay.style.background = "linear-gradient(180deg, #ffdee9, #b5fffc)";
            overlay.style.display = "flex";
            overlay.style.justifyContent = "center";
            overlay.style.alignItems = "center";
            overlay.style.fontSize = "48px";
            overlay.style.color = "#444";
            overlay.style.zIndex = 9999;
            overlay.style.opacity = 0;
            overlay.style.transition = "opacity 0.6s ease-in-out";
            overlay.innerHTML = transitionMessages[Math.floor(Math.random() * transitionMessages.length)];
        
            document.body.appendChild(overlay);
        
            // Fade in
            requestAnimationFrame(() => (overlay.style.opacity = 1));
        
            // Hold for a second, then fade out
            setTimeout(() => {
                overlay.style.opacity = 0;
                setTimeout(() => {
                    document.body.removeChild(overlay);
                    onFinish?.();
                }, 600);
            }, 1500);
        }


        function initAudio() {
            if (!audioContext) {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
        }

        function playCorrectSound() {
            initAudio();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = 523.25;
            gainNode.gain.value = 0.1;

            oscillator.start();
            setTimeout(() => (oscillator.frequency.value = 659.25), 100);
            setTimeout(() => (oscillator.frequency.value = 783.99), 200);
            setTimeout(() => oscillator.stop(), 300);
        }

        function playWrongSound() {
            initAudio();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = 200;
            oscillator.type = "sine";
            gainNode.gain.value = 0.05;

            oscillator.start();
            setTimeout(() => oscillator.stop(), 200);
        }