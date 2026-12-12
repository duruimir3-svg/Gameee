//

let player;
let platforms = [];
let state = "START";    

let climbed = 0;        // how far the camera has scrolled up 
let score = 0;
let highScore = 0;
let isNewRecord = false;
let topPlatformY;       // y of the highest platform created so far
let lastSafeX;          // x of the last safe platform created

const MAX_SIDE_STEP = 200; // max sideways distance 

const SCROLL_LINE = 0.4;   // 

function setup() {
    createCanvas(600, 600);
    initArt();
    highScore = loadHighScore();
    resetGame();
}

function draw() {
    if (state === "START") {
        drawStartScreen(highScore);
    } else if (state === "PLAYING") {
        updateGame();
        drawGame();
        drawScore(score);
    } else if (state === "GAME_OVER") {
        drawGame();
        drawGameOverScreen(score, highScore, isNewRecord);
    }
}

function keyPressed() {
    if (state === "START" && key === " ") {
        startGame();
    } else if (state === "GAME_OVER") {
        if (key === " " || key === "r" || key === "R") {
            startGame();
        } else if (key === "m" || key === "M") {
            state = "START";
        }
    }

    // stop SPACE and arrow keys from scrolling the web page
    if (key === " " || keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW) {
        return false;
    }
}

// game flow 

function startGame() {
    resetGame();
    state = "PLAYING";
}

function resetGame() {
    player = new Player(width / 2 - 15, height - 120);
    platforms = [];
    climbed = 0;
    score = 0;
    isNewRecord = false;

    // a safe platform
    const first = new Platform(width / 2 - PLATFORM_W / 2, height - 40);
    platforms.push(first);
    topPlatformY = first.y;
    lastSafeX = first.x;
    generatePlatforms();

    player.jump();
}

function updateGame() {
    player.update();

    for (const p of platforms) {
        p.update();
    }

    // collision
    for (const p of platforms) {
        if (p.isLandedOn(player)) {
            const bounced = p.onLand(player);
            if (bounced) {
                break;
            }
        }
    }

    // scroll the world down 
    const line = height * SCROLL_LINE;
    if (player.y < line) {
        const dy = line - player.y;
        player.y = line;
        for (const p of platforms) {
            p.scroll(dy);
        }
        topPlatformY += dy;
        scrollStars(dy);
        climbed += dy;
        score = floor(climbed / 10);
    }

    // remove old platforms and add new ones 
    platforms = platforms.filter((p) => !p.isOffScreen());
    generatePlatforms();

    // lose 
    if (player.y > height) {
        endGame();
    }
}

function endGame() {
    state = "GAME_OVER";
    if (score > highScore) {
        highScore = score;
        isNewRecord = true;
        saveHighScore(highScore);
    }
}

function drawGame() {
    drawBackground();
    for (const p of platforms) {
        p.draw();
    }
    player.draw();
}

// platform generation

// 0 at the start, 1 after climbing
function difficulty() {
    return min(climbed / 15000, 1);
}

// creates platforms until   filled
function generatePlatforms() {
    while (topPlatformY > -30) {
        const d = difficulty();

        // the gap grows with difficulty 
        const gap = random(45 + d * 25, 75 + d * 25);
        const y = topPlatformY - gap;

        // the main platform safe to land on
        platforms.push(createSafePlatform(y, d));

        // a trap
        if (random() < 0.12 + d * 0.25) {
            const bx = random(0, width - PLATFORM_W);
            platforms.push(new BreakingPlatform(bx, y + gap / 2));
        }

        topPlatformY = y;
    }
}

function createSafePlatform(y, d) {
    // keep each step  reach sideways 
    const x = constrain(lastSafeX + random(-MAX_SIDE_STEP, MAX_SIDE_STEP), 0, width - PLATFORM_W);
    lastSafeX = x;
    const movingChance = 0.1 + d * 0.35;

    if (climbed > 300 && random() < movingChance) {
        const axis = random() < 0.7 ? "x" : "y";
        return new MovingPlatform(x, y, axis);
    }
    return new Platform(x, y);
}

//high score (saved in the browser)

function loadHighScore() {
    try {
        return Number(localStorage.getItem("spaceJumpHighScore")) || 0;
    } catch (e) {
        return 0;
    }
}

function saveHighScore(value) {
    try {
        localStorage.setItem("spaceJumpHighScore", value);
    } catch (e) {
       
    }
}
