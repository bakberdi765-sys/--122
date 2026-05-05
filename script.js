let score = 0;
let level = 1;
let timeLeft = 60;
let gameActive = false;
let balls = [];
let ballInterval;
let timerInterval;

const scoreDisplay = document.getElementById('score');
const levelDisplay = document.getElementById('level');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('startBtn');
const gameContainer = document.getElementById('gameContainer');

startBtn.addEventListener('click', startGame);

function startGame() {
    if (gameActive) return;
    gameActive = true;
    score = 0;
    level = 1;
    timeLeft = 60;
    balls = [];
    updateDisplays();
    startBtn.textContent = 'Игра идет...';
    startBtn.disabled = true;

    // Очистить контейнер
    gameContainer.innerHTML = '';

    // Запустить таймер
    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplays();
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);

    // Создавать шарики
    createBalls();
}

function createBalls() {
    ballInterval = setInterval(() => {
        if (!gameActive) return;
        const ball = document.createElement('div');
        ball.className = 'ball';
        ball.style.left = Math.random() * (gameContainer.offsetWidth - 40) + 'px';
        ball.style.top = '0px';
        gameContainer.appendChild(ball);

        // Анимация падения
        let top = 0;
        const fallSpeed = 2 + level * 0.5; // Увеличиваем скорость с уровнем
        const fallInterval = setInterval(() => {
            if (!gameActive) {
                clearInterval(fallInterval);
                return;
            }
            top += fallSpeed;
            ball.style.top = top + 'px';

            // Если шарик упал вниз
            if (top > gameContainer.offsetHeight) {
                clearInterval(fallInterval);
                ball.remove();
                // Штраф за пропущенный шарик
                score = Math.max(0, score - 5);
                updateDisplays();
            }
        }, 20);

        // Клик по шарику
        ball.addEventListener('click', () => {
            clearInterval(fallInterval);
            ball.remove();
            score += 10;
            updateDisplays();
            checkLevelUp();
        });

        // Удалить шарик через 5 секунд, если не кликнули
        setTimeout(() => {
            if (ball.parentNode) {
                ball.remove();
            }
        }, 5000);
    }, 1000 - level * 50); // Увеличиваем частоту с уровнем
}

function checkLevelUp() {
    if (score >= level * 100) {
        level++;
        updateDisplays();
        // Можно добавить звуковой эффект или анимацию
    }
}

function updateDisplays() {
    scoreDisplay.textContent = `Очки: ${score}`;
    levelDisplay.textContent = `Уровень: ${level}`;
    timeDisplay.textContent = `Время: ${timeLeft} сек`;
}

function endGame() {
    gameActive = false;
    clearInterval(ballInterval);
    clearInterval(timerInterval);
    startBtn.textContent = 'Начать игру';
    startBtn.disabled = false;

    // Сохранить рекорд
    saveScore();

    alert(`Игра окончена!\\nОчки: ${score}\\nУровень: ${level}\\n\\nПопробуй снова!`);
}

function saveScore() {
    const scores = JSON.parse(localStorage.getItem('gamingArcadeScores') || '[]');
    scores.push({ score, level, date: new Date().toLocaleString() });
    scores.sort((a, b) => b.score - a.score);
    localStorage.setItem('gamingArcadeScores', JSON.stringify(scores.slice(0, 10))); // Топ 10
}
