const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

const size = 20;
const cells = 20;

let snake;
let food;
let dx;
let dy;
let score;
let timer;
let running = false;
let gameOver = false;

function startGame() {
    clearInterval(timer);

    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];

    dx = 1;
    dy = 0;
    score = 0;

    running = true;
    gameOver = false;

    scoreElement.textContent = score;
    message.textContent = "Управляй стрелками!";
    startBtn.textContent = "RESTART";

    createFood();
    draw();

    timer = setInterval(update, 130);
}

function createFood() {
    do {
        food = {
            x: Math.floor(Math.random() * cells),
            y: Math.floor(Math.random() * cells)
        };
    } while (snake.some(part =>
        part.x === food.x && part.y === food.y
    ));
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Рисуем сетку
    ctx.strokeStyle = "#263b30";

    for (let i = 0; i <= canvas.width; i += size) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
    }

    // Рисуем яблоко
    ctx.fillStyle = "#ff4040";
    ctx.beginPath();
    ctx.arc(
        food.x * size + 10,
        food.y * size + 10,
        9,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Рисуем змейку
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#35e66b" : "#20a84b";

        ctx.fillRect(
            part.x * size + 1,
            part.y * size + 1,
            size - 2,
            size - 2
        );
    });
}

function update() {
    if (!running) return;

    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    const ateFood =
        head.x === food.x && head.y === food.y;

    const body = ateFood
        ? snake
        : snake.slice(0, -1);

    // Проверяем столкновения
    if (
        head.x < 0 ||
        head.x >= cells ||
        head.y < 0 ||
        head.y >= cells ||
        body.some(part =>
            part.x === head.x && part.y === head.y
        )
    ) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (ateFood) {
        score += 10;
        scoreElement.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    draw();
}

function endGame() {
    running = false;
    gameOver = true;

    clearInterval(timer);

    message.textContent =
        "Игра окончена! Твой счёт: " + score;

    startBtn.textContent = "PLAY AGAIN";
}

document.addEventListener("keydown", function(event) {
    if (!running) return;

    if (event.key === "ArrowUp" && dy !== 1) {
        dx = 0;
        dy = -1;
    }

    if (event.key === "ArrowDown" && dy !== -1) {
        dx = 0;
        dy = 1;
    }

    if (event.key === "ArrowLeft" && dx !== 1) {
        dx = -1;
        dy = 0;
    }

    if (event.key === "ArrowRight" && dx !== -1) {
        dx = 1;
        dy = 0;
    }
});

startBtn.addEventListener("click", startGame);

// Начальный экран
ctx.fillStyle = "#35e66b";
ctx.font = "bold 22px Arial";
ctx.textAlign = "center";
ctx.fillText("SNAKE GAME", 200, 190);
