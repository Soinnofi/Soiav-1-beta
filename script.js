// Системные настройки
let systemSettings = {
    theme: 'light',
    wallpaper: '1',
    userName: 'Пользователь',
    highScores: {
        snake: 0,
        tetris: 0,
        memory: 999
    },
    wifiEnabled: true,
    bluetoothEnabled: false
};

// Переменные для перемещения окон
let dragWindow = null;
let dragOffset = { x: 0, y: 0 };

// Инициализация системы
function initSystem() {
    loadSettings();
    applySettings();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    initGames();
    initGestures();
    autoDetectScreen();
}

// Авто-определение экрана
function autoDetectScreen() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    document.getElementById('currentResolution').textContent = `${width}x${height}`;
}

function changeResolution(res) {
    if (res === 'auto') {
        autoDetectScreen();
    } else {
        document.getElementById('currentResolution').textContent = res;
    }
}

// Инициализация жестов (только справа)
function initGestures() {
    let startX = 0;
    let currentX = 0;
    let isSwiping = false;

    document.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            startX = e.touches[0].clientX;
            currentX = startX;
            isSwiping = true;
        }
    });

    document.addEventListener('touchmove', (e) => {
        if (!isSwiping) return;
        currentX = e.touches[0].clientX;
        const diff = startX - currentX;
        
        // Только свайп справа налево
        if (diff < -50 && startX > window.innerWidth - 100) {
            e.preventDefault();
            openSideMenu();
            isSwiping = false;
        }
    });

    document.addEventListener('touchend', () => {
        isSwiping = false;
    });

    // Для десктопа - клик по правому краю
    document.addEventListener('click', (e) => {
        if (e.clientX > window.innerWidth - 10) {
            openSideMenu();
        }
    });
}

// Загрузка и сохранение настроек
function loadSettings() {
    const saved = localStorage.getItem('savetiSettings');
    if (saved) {
        systemSettings = { ...systemSettings, ...JSON.parse(saved) };
    }
}

function saveSettings() {
    localStorage.setItem('savetiSettings', JSON.stringify(systemSettings));
}

// Применение настроек
function applySettings() {
    document.documentElement.setAttribute('data-theme', systemSettings.theme);
    
    const wallpapers = {
        '1': 'https://images.unsplash.com/photo-1505506874110-6a7a69069a08?w=1920',
        '2': 'https://images.unsplash.com/photo-1502691876148-a84978e59af8?w=1920',
        '3': 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1920',
        '4': 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=1920'
    };
    
    const desktop = document.querySelector('.desktop');
    if (desktop) {
        desktop.style.backgroundImage = `url('${wallpapers[systemSettings.wallpaper]}')`;
    }
    
    safeUpdateElement('taskbarUserAvatar', systemSettings.userName.charAt(0).toUpperCase());
    safeUpdateElement('menuUserAvatar', systemSettings.userName.charAt(0).toUpperCase());
    safeUpdateElement('menuUserName', systemSettings.userName);
    updateLiveTiles();
    updateQuickActions();
}

function safeUpdateElement(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) element.textContent = value;
}

function updateLiveTiles() {
    safeUpdateElement('snakeHighScore', 'Рекорд: ' + systemSettings.highScores.snake);
    safeUpdateElement('tetrisHighScore', 'Рекорд: ' + systemSettings.highScores.tetris);
    const memoryBest = systemSettings.highScores.memory === 999 ? '0' : systemSettings.highScores.memory;
    safeUpdateElement('memoryBestAttempt', 'Лучше: ' + memoryBest);
}

function updateQuickActions() {
    safeUpdateElement('wifiStatus', systemSettings.wifiEnabled ? 'Вкл' : 'Выкл');
    safeUpdateElement('bluetoothStatus', systemSettings.bluetoothEnabled ? 'Вкл' : 'Выкл');
}

// Мастер настройки
let currentStep = 1;

function showStep(step) {
    document.querySelectorAll('.setup-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`step${step}`).classList.add('active');
    currentStep = step;
}

function nextStep(step) {
    showStep(step);
}

function prevStep(step) {
    showStep(step);
}

function completeSetup() {
    const userName = document.getElementById('userName').value || 'Пользователь';
    systemSettings.userName = userName;
    saveSettings();
    applySettings();
    document.getElementById('setupWizard').classList.remove('active');
    initGames();
}

// Обработчики выбора
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.theme-option').forEach(option => {
        option.addEventListener('click', () => {
            systemSettings.theme = option.dataset.theme;
        });
    });

    document.querySelectorAll('.wallpaper-option').forEach(option => {
        option.addEventListener('click', () => {
            systemSettings.wallpaper = option.dataset.wallpaper;
        });
    });
});

// СИСТЕМНЫЕ ФУНКЦИИ - ИСПРАВЛЕННЫЕ
function toggleStart() {
    const startMenu = document.getElementById('startMenu');
    if (startMenu) {
        startMenu.classList.toggle('active');
        document.body.style.overflow = startMenu.classList.contains('active') ? 'hidden' : '';
    }
    closeAllMenus();
}

function openApp(appName) {
    closeAllMenus();
    const appWindow = document.getElementById(appName + 'Window');
    if (appWindow) appWindow.classList.add('active');
}

function closeApp(appName) {
    const appWindow = document.getElementById(appName + 'Window');
    if (appWindow) appWindow.classList.remove('active');
}

// МЕНЮ - ИСПРАВЛЕННЫЕ ФУНКЦИИ
function openSideMenu() {
    closeAllMenus();
    const sideMenu = document.getElementById('sideMenu');
    if (sideMenu) sideMenu.classList.add('active');
}

function closeSideMenu() {
    const sideMenu = document.getElementById('sideMenu');
    if (sideMenu) sideMenu.classList.remove('active');
}

function toggleNotificationCenter() {
    closeAllMenus();
    const nc = document.getElementById('notificationCenter');
    if (nc) nc.classList.toggle('active');
}

function closeNotificationCenter() {
    const nc = document.getElementById('notificationCenter');
    if (nc) nc.classList.remove('active');
}

function toggleAccountMenu() {
    closeAllMenus();
    const accountMenu = document.getElementById('accountMenu');
    if (accountMenu) accountMenu.classList.toggle('active');
}

function closeAccountMenu() {
    const accountMenu = document.getElementById('accountMenu');
    if (accountMenu) accountMenu.classList.remove('active');
}

function closeAllMenus() {
    closeSideMenu();
    closeNotificationCenter();
    closeAccountMenu();
    // Не закрываем Пуск здесь, чтобы он мог открываться отдельно
}

function closeStartMenu() {
    const startMenu = document.getElementById('startMenu');
    if (startMenu) startMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// Обработчик кликов вне меню
document.addEventListener('click', function(e) {
    // Закрытие меню аккаунта
    const accountMenu = document.getElementById('accountMenu');
    const accountBtn = document.querySelector('.account-btn');
    if (accountMenu && accountMenu.classList.contains('active') && 
        !accountMenu.contains(e.target) && 
        !accountBtn.contains(e.target)) {
        closeAccountMenu();
    }
    
    // Закрытие бокового меню
    const sideMenu = document.getElementById('sideMenu');
    if (sideMenu && sideMenu.classList.contains('active') && 
        !sideMenu.contains(e.target) && 
        e.clientX < window.innerWidth - 320) { // 320px - ширина меню
        closeSideMenu();
    }
    
    // Закрытие центра уведомлений
    const notificationCenter = document.getElementById('notificationCenter');
    if (notificationCenter && notificationCenter.classList.contains('active') && 
        !notificationCenter.contains(e.target) && 
        e.clientX < window.innerWidth - 300) {
        closeNotificationCenter();
    }
    
    // Закрытие Пуска при клике на рабочий стол
    const startMenu = document.getElementById('startMenu');
    const startBtn = document.querySelector('.start-btn');
    if (startMenu && startMenu.classList.contains('active') && 
        !startMenu.contains(e.target) && 
        !startBtn.contains(e.target)) {
        closeStartMenu();
    }
});

// Поиск в боковом меню
function searchApps(query) {
    const tiles = document.querySelectorAll('.live-tile');
    const lowerQuery = query.toLowerCase().trim();
    
    tiles.forEach(tile => {
        const title = tile.querySelector('.tile-title').textContent.toLowerCase();
        if (title.includes(lowerQuery) || query === '') {
            tile.style.display = 'flex';
        } else {
            tile.style.display = 'none';
        }
    });
}

// Быстрые действия
function toggleWifi() {
    systemSettings.wifiEnabled = !systemSettings.wifiEnabled;
    saveSettings();
    updateQuickActions();
}

function toggleBluetooth() {
    systemSettings.bluetoothEnabled = !systemSettings.bluetoothEnabled;
    saveSettings();
    updateQuickActions();
}

// Функции питания
function shutdown() {
    if (confirm('Выключить систему?')) {
        document.body.style.opacity = '0';
        setTimeout(() => {
            alert('Система выключена');
            document.body.style.opacity = '1';
            closeAllMenus();
        }, 1000);
    }
}

function restart() {
    if (confirm('Перезагрузить систему?')) {
        document.body.style.opacity = '0';
        setTimeout(() => {
            alert('Система перезагружается');
            document.body.style.opacity = '1';
            closeAllMenus();
        }, 1000);
    }
}

function sleep() {
    document.body.style.opacity = '0.7';
    setTimeout(() => {
        alert('Режим сна');
        document.body.style.opacity = '1';
        closeAllMenus();
    }, 500);
}

// Настройки
function openSettings() {
    openApp('settings');
    closeAllMenus();
}

// Перемещение окон
function startDrag(e, windowId) {
    dragWindow = document.getElementById(windowId);
    const rect = dragWindow.getBoundingClientRect();
    dragOffset.x = e.clientX - rect.left;
    dragOffset.y = e.clientY - rect.top;
    
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);
    document.addEventListener('touchmove', drag);
    document.addEventListener('touchend', stopDrag);
}

function drag(e) {
    if (!dragWindow) return;
    
    const clientX = e.clientX || e.touches[0].clientX;
    const clientY = e.clientY || e.touches[0].clientY;
    
    dragWindow.style.left = (clientX - dragOffset.x) + 'px';
    dragWindow.style.top = (clientY - dragOffset.y) + 'px';
}

function stopDrag() {
    dragWindow = null;
    document.removeEventListener('mousemove', drag);
    document.removeEventListener('mouseup', stopDrag);
    document.removeEventListener('touchmove', drag);
    document.removeEventListener('touchend', stopDrag);
}

// Обновление времени
function updateDateTime() {
    const now = new Date();
    safeUpdateElement('time', 
        now.getHours().toString().padStart(2, '0') + ':' + 
        now.getMinutes().toString().padStart(2, '0')
    );
}

// Инициализация
window.addEventListener('load', () => {
    if (!localStorage.getItem('savetiSettings')) {
        document.getElementById('setupWizard').classList.add('active');
        showStep(1);
    } else {
        initSystem();
    }
});

// ИГРА 1: ЗМЕЙКА
let snakeCanvas, snakeCtx;
const gridSize = 20;
let snake = [{x: 10, y: 10}];
let food = {x: 15, y: 15};
let dx = 0;
let dy = 0;
let snakeScore = 0;
let snakeGameInterval;

function initSnake() {
    snakeCanvas = document.getElementById('snakeGame');
    if (snakeCanvas) {
        snakeCtx = snakeCanvas.getContext('2d');
    }
}

function drawSnake() {
    if (!snakeCtx) return;
    snakeCtx.fillStyle = '#00b894';
    snake.forEach(segment => {
        snakeCtx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

function drawFood() {
    if (!snakeCtx) return;
    snakeCtx.fillStyle = '#e17055';
    snakeCtx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

function moveSnake() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
        snakeScore += 10;
        safeUpdateElement('snakeScore', snakeScore);
        generateFood();
    } else {
        snake.pop();
    }
}

function generateFood() {
    if (!snakeCanvas) return;
    food.x = Math.floor(Math.random() * (snakeCanvas.width / gridSize));
    food.y = Math.floor(Math.random() * (snakeCanvas.height / gridSize));
}

function checkCollision() {
    if (!snakeCanvas) return true;
    const head = snake[0];
    if (head.x < 0 || head.x >= snakeCanvas.width / gridSize || 
        head.y < 0 || head.y >= snakeCanvas.height / gridSize) {
        return true;
    }
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

function gameLoop() {
    if (!snakeCtx || !snakeCanvas) return;
    if (checkCollision()) {
        clearInterval(snakeGameInterval);
        if (snakeScore > systemSettings.highScores.snake) {
            systemSettings.highScores.snake = snakeScore;
            saveSettings();
            updateLiveTiles();
        }
        alert('Игра окончена! Счет: ' + snakeScore + '\nРекорд: ' + systemSettings.highScores.snake);
        resetSnake();
        return;
    }
    snakeCtx.clearRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    moveSnake();
    drawFood();
    drawSnake();
}

document.addEventListener('keydown', (e) => {
    const snakeWindow = document.getElementById('snakeWindow');
    if (!snakeWindow || !snakeWindow.classList.contains('active')) return;
    switch(e.key) {
        case 'ArrowUp': if (dy !== 1) { dx = 0; dy = -1; } break;
        case 'ArrowDown': if (dy !== -1) { dx = 0; dy = 1; } break;
        case 'ArrowLeft': if (dx !== 1) { dx = -1; dy = 0; } break;
        case 'ArrowRight': if (dx !== -1) { dx = 1; dy = 0; } break;
    }
});

function resetSnake() {
    initSnake();
    snake = [{x: 10, y: 10}];
    dx = 0;
    dy = 0;
    snakeScore = 0;
    safeUpdateElement('snakeScore', '0');
    generateFood();
    if (snakeGameInterval) clearInterval(snakeGameInterval);
    if (snakeCanvas) snakeGameInterval = setInterval(gameLoop, 200);
}

// ИГРА 2: ТЕТРИС
let tetrisCanvas, tetrisCtx;
const BLOCK_SIZE = 30;
const COLS = 10;
const ROWS = 20;
let tetrisBoard = Array(ROWS).fill().map(() => Array(COLS).fill(0));
let tetrisScore = 0;
let tetrisLevel = 1;
let tetrisGameInterval;

const SHAPES = [
    [[1,1,1,1]],
    [[1,1],[1,1]],
    [[1,1,1],[0,1,0]],
    [[1,1,1],[1,0,0]],
    [[1,1,1],[0,0,1]]
];

let currentPiece = {
    shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    x: 3,
    y: 0
};

function initTetris() {
    tetrisCanvas = document.getElementById('tetrisGame');
    if (tetrisCanvas) {
        tetrisCtx = tetrisCanvas.getContext('2d');
    }
}

function drawTetris() {
    if (!tetrisCtx || !tetrisCanvas) return;
    tetrisCtx.clearRect(0, 0, tetrisCanvas.width, tetrisCanvas.height);
    
    // Рисуем доску
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (tetrisBoard[y][x]) {
                tetrisCtx.fillStyle = '#0984e3';
                tetrisCtx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
                tetrisCtx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
            }
        }
    }
    
    // Рисуем текущую фигуру
    tetrisCtx.fillStyle = '#e17055';
    currentPiece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value) {
                tetrisCtx.fillRect((currentPiece.x + x) * BLOCK_SIZE, 
                                 (currentPiece.y + y) * BLOCK_SIZE, 
                                 BLOCK_SIZE, BLOCK_SIZE);
                tetrisCtx.strokeRect((currentPiece.x + x) * BLOCK_SIZE, 
                                   (currentPiece.y + y) * BLOCK_SIZE, 
                                   BLOCK_SIZE, BLOCK_SIZE);
            }
        });
    });
}

function moveTetrisPiece(dx, dy) {
    currentPiece.x += dx;
    currentPiece.y += dy;
    if (isCollision()) {
        currentPiece.x -= dx;
        currentPiece.y -= dy;
        if (dy > 0) {
            lockPiece();
            removeLines();
            currentPiece = {
                shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
                x: 3,
                y: 0
            };
            if (isCollision()) {
                clearInterval(tetrisGameInterval);
                alert('Игра окончена! Счет: ' + tetrisScore);
                resetTetris();
            }
        }
        return false;
    }
    return true;
}

function isCollision() {
    return currentPiece.shape.some((row, y) => 
        row.some((value, x) => 
            value && (
                currentPiece.x + x < 0 ||
                currentPiece.x + x >= COLS ||
                currentPiece.y + y >= ROWS ||
                (currentPiece.y + y >= 0 && tetrisBoard[currentPiece.y + y][currentPiece.x + x])
            )
        )
    );
}

function lockPiece() {
    currentPiece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value && currentPiece.y + y >= 0) {
                tetrisBoard[currentPiece.y + y][currentPiece.x + x] = 1;
            }
        });
    });
}

function removeLines() {
    let linesCleared = 0;
    for (let y = ROWS - 1; y >= 0; y--) {
        if (tetrisBoard[y].every(cell => cell === 1)) {
            tetrisBoard.splice(y, 1);
            tetrisBoard.unshift(Array(COLS).fill(0));
            linesCleared++;
            y++;
        }
    }
    if (linesCleared > 0) {
        tetrisScore += linesCleared * 100;
        tetrisLevel = Math.floor(tetrisScore / 1000) + 1;
        safeUpdateElement('tetrisScore', tetrisScore);
        safeUpdateElement('tetrisLevel', tetrisLevel);
        if (tetrisScore > systemSettings.highScores.tetris) {
            systemSettings.highScores.tetris = tetrisScore;
            saveSettings();
            updateLiveTiles();
        }
    }
}

function rotatePiece() {
    const rotated = currentPiece.shape[0].map((_, i) =>
        currentPiece.shape.map(row => row[i]).reverse()
    );
    const originalShape = currentPiece.shape;
    currentPiece.shape = rotated;
    if (isCollision()) {
        currentPiece.shape = originalShape;
    }
}

document.addEventListener('keydown', (e) => {
    const tetrisWindow = document.getElementById('tetrisWindow');
    if (!tetrisWindow || !tetrisWindow.classList.contains('active')) return;
    switch(e.key) {
        case 'ArrowLeft': moveTetrisPiece(-1, 0); break;
        case 'ArrowRight': moveTetrisPiece(1, 0); break;
        case 'ArrowDown': moveTetrisPiece(0, 1); break;
        case 'ArrowUp': rotatePiece(); break;
    }
    drawTetris();
});

function tetrisGameLoop() {
    moveTetrisPiece(0, 1);
    drawTetris();
}

function resetTetris() {
    initTetris();
    tetrisBoard = Array(ROWS).fill().map(() => Array(COLS).fill(0));
    tetrisScore = 0;
    tetrisLevel = 1;
    safeUpdateElement('tetrisScore', '0');
    safeUpdateElement('tetrisLevel', '1');
    currentPiece = {
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        x: 3,
        y: 0
    };
    if (tetrisGameInterval) clearInterval(tetrisGameInterval);
    if (tetrisCanvas) tetrisGameInterval = setInterval(tetrisGameLoop, 1000 - (tetrisLevel - 1) * 100);
}

// ИГРА 3: ПАМЯТЬ
const memoryCards = ['🍎', '🍌', '🍒', '🍇', '🍊', '🍋', '🍉', '🍓'];
let memoryDeck = [...memoryCards, ...memoryCards];
let flippedCards = [];
let memoryAttempts = 0;

function createMemoryGame() {
    const grid = document.getElementById('memoryGrid');
    if (!grid) return;
    grid.innerHTML = '';
    memoryDeck = shuffle([...memoryDeck]);
    memoryDeck.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.textContent = emoji;
        card.dataset.index = index;
        card.addEventListener('click', () => flipCard(card));
        grid.appendChild(card);
    });
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function flipCard(card) {
    if (flippedCards.length < 2 && !card.classList.contains('revealed')) {
        card.classList.add('revealed');
        flippedCards.push(card);
        if (flippedCards.length === 2) {
            memoryAttempts++;
            safeUpdateElement('memoryAttempts', memoryAttempts);
            checkMatch();
        }
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.textContent === card2.textContent) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        flippedCards = [];
        if (document.querySelectorAll('.memory-card.matched').length === memoryDeck.length) {
            if (memoryAttempts < systemSettings.highScores.memory) {
                systemSettings.highScores.memory = memoryAttempts;
                saveSettings();
                updateLiveTiles();
            }
            setTimeout(() => {
                alert(`Поздравляем! Вы выиграли за ${memoryAttempts} попыток!\nЛучший результат: ${systemSettings.highScores.memory}`);
            }, 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('revealed');
            card2.classList.remove('revealed');
            flippedCards = [];
        }, 1000);
    }
}

function resetMemory() {
    flippedCards = [];
    memoryAttempts = 0;
    safeUpdateElement('memoryAttempts', '0');
    createMemoryGame();
}

// Инициализация игр
function initGames() {
    resetSnake();
    resetTetris();
    createMemoryGame();
}