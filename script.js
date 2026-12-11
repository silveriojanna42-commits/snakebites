const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

const box = 20;
const totalBoxes = canvas.width / box;

let snake;
let food;
let direction;
let nextDirection;
let score = 0;
let gameRunning = false;
let gameLoop = null;

function createFood() {
    let newFood;

    do {
        newFood = {
            x: Math.floor(Math.random() * totalBoxes),
            y: Math.floor(Math.random() * totalBoxes)
        };
    } while (snake.some(part =>
        part.x === newFood.x && part.y === newFood.y
    ));

    return newFood;
}

function startGame() {
    clearInterval(gameLoop);

    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];

    direction = "RIGHT";
    nextDirection = "RIGHT";
    score = 0;

    scoreDisplay.textContent = score;
    message.textContent = "Use arrow keys or buttons to move!";
    startBtn.textContent = "RESTART GAME";

    food = createFood();
    gameRunning = true;

    drawGame();
    gameLoop = setInterval(updateGame, 120);
}

function changeDirection(newDirection) {
    if (!gameRunning) return;

    if (newDirection === "UP" && direction !== "DOWN") {
        nextDirection = "UP";
    } else if (newDirection === "DOWN" && direction !== "UP") {
        nextDirection = "DOWN";
    } else if (newDirection === "LEFT" && direction !== "RIGHT") {
        nextDirection = "LEFT";
    } else if (newDirection === "RIGHT" && direction !== "LEFT") {
        nextDirection = "RIGHT";
    }
}

function updateGame() {
    direction = nextDirection;

    const head = { ...snake[0] };

    switch (direction) {
        case "UP":
            head.y--;
            break;
        case "DOWN":
            head.y++;
            break;
        case "LEFT":
            head.x--;
            break;
        case "RIGHT":
            head.x++;
            break;
    }

    // Check wall collision.
    if (
        head.x < 0 ||
        head.x >= totalBoxes ||
        head.y < 0 ||
        head.y >= totalBoxes
    ) {
        endGame();
        return;
    }

    const eatingFood =
        head.x === food.x && head.y === food.y;

    // Check collision with the snake's body.
    const bodyToCheck = eatingFood ? snake : snake.slice(0, -1);

    if (bodyToCheck.some(part =>
        part.x === head.x && part.y === head.y
    )) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (eatingFood) {
        score += 10;
        scoreDisplay.textContent = score;
        food = createFood();
    } else {
        snake.pop();
    }

    drawGame();
}

function drawGame() {
    ctx.fillStyle = "#0b1220";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw food.
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(
        food.x * box,
        food.y * box,
        box - 2,
        box - 2
    );

    // Draw snake.
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#86efac" : "#22c55e";

        ctx.fillRect(
            part.x * box,
            part.y * box,
            box - 2,
            box - 2
        );
    });
}

function endGame() {
    clearInterval(gameLoop);
    gameRunning = false;

    message.textContent = "GAME OVER! Final Score: " + score;
    startBtn.textContent = "PLAY AGAIN";
}

startBtn.addEventListener("click", startGame);

document.addEventListener("keydown", function(event) {
    const keys = {
        ArrowUp: "UP",
        ArrowDown: "DOWN",
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT"
    };

    if (keys[event.key]) {
        event.preventDefault();
        changeDirection(keys[event.key]);
    }
});

document.getElementById("upBtn").addEventListener("click", () => changeDirection("UP"));
document.getElementById("downBtn").addEventListener("click", () => changeDirection("DOWN"));
document.getElementById("leftBtn").addEventListener("click", () => changeDirection("LEFT"));
document.getElementById("rightBtn").addEventListener("click", () => changeDirection("RIGHT"));