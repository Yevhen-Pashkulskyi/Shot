// === 1. Отримуємо доступ до наших елементів ===
const gameArea = document.getElementById('game-area');
const player = document.getElementById('player');
const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score');

let score = 0;
let targetSpeed = 4; // Швидкість руху мішені

// === 2. Рух гравця ===
gameArea.addEventListener('mousemove', function(event) {
  // event.offsetX - це координата миші відносно лівого краю gameArea
  let playerX = event.offsetX - (player.offsetWidth / 2); // Центруємо гармату під мишею

  // Обмежуємо рух в межах ігрової зони
  if (playerX < 0) {
    playerX = 0;
  }
  if (playerX > gameArea.offsetWidth - player.offsetWidth) {
    playerX = gameArea.offsetWidth - player.offsetWidth;
  }

  // Змінюємо стиль
  player.style.left = playerX + 'px';
});

// === 3. Постріл (Створення кулі) ===
gameArea.addEventListener('click', function(event) {
  // Створюємо новий елемент <div> для кулі
  let bullet = document.createElement('div');
  bullet.className = 'bullet'; // Додаємо CSS-клас
  gameArea.appendChild(bullet); // Додаємо кулю в ігрову зону

  // Встановлюємо початкову позицію кулі
  // (вона з'являється над центром гармати)
  bullet.style.left = (player.offsetLeft + player.offsetWidth / 2 - bullet.offsetWidth / 2) + 'px';
  bullet.style.top = (player.offsetTop - bullet.offsetHeight) + 'px';
});


// === 4. Головний ігровий цикл (Анімація) ===
setInterval(gameLoop, 16);

function gameLoop() {
  moveBullets();
  moveTarget();
  checkCollisions();
}

// === 4.1. Рух куль ===
function moveBullets() {
  // Знаходимо всі кулі на екрані
  let bullets = document.querySelectorAll('.bullet');

  bullets.forEach(function(bullet) {
    // Отримуємо поточну позицію
    let currentTop = parseInt(bullet.style.top);

    // Рухаємо вгору
    bullet.style.top = (currentTop - 10) + 'px';

    // Видаляємо кулю, якщо вона вилетіла за межі екрана
    if (currentTop < 0) {
      bullet.remove();
    }
  });
}

// === 4.2. Рух мішені ===
function moveTarget() {
  let currentLeft = target.offsetLeft;
  target.style.left = (currentLeft + targetSpeed) + 'px';

  // Логіка відскоку від стін
  if (currentLeft + targetSpeed > gameArea.offsetWidth - target.offsetWidth || currentLeft + targetSpeed < 0) {
    targetSpeed = -targetSpeed; // Міняємо напрямок
  }
}

// === 4.3. Перевірка влучень (Collision Detection) ===
function checkCollisions() {
  let bullets = document.querySelectorAll('.bullet');
  let targetRect = target.getBoundingClientRect(); // Позиція мішені

  bullets.forEach(function(bullet) {
    let bulletRect = bullet.getBoundingClientRect(); // Позиція кулі

    // Примітивна перевірка зіткнення
    if (
      bulletRect.left < targetRect.right &&
      bulletRect.right > targetRect.left &&
      bulletRect.top < targetRect.bottom &&
      bulletRect.bottom > targetRect.top
    ) {
      // ВЛУЧЕННЯ!
      bullet.remove(); // Видаляємо кулю
      score++; // Збільшуємо рахунок

      // Оновлюємо текст рахунку
      scoreDisplay.innerHTML = 'Рахунок: ' + score;

      // Переміщуємо мішень у нове випадкове місце
      let newTargetLeft = Math.floor(Math.random() * (gameArea.offsetWidth - target.offsetWidth));
      target.style.left = newTargetLeft + 'px';
    }
  });
}
