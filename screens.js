

const GAME_TITLE = "SPACE JUMP";

function drawTextCentered(txt, y, size, col) {
    noStroke();
    fill(col);
    textAlign(CENTER, CENTER);
    textSize(size);
    text(txt, width / 2, y);
}

function drawStartScreen(highScore) {
    drawBackground();

    // title
    textStyle(BOLD);
    drawTextCentered(GAME_TITLE, 140, 56, "#5BE37D");
    textStyle(NORMAL);
    drawTextCentered("A Doodle Jump game", 190, 18, "#B8C1D1");

    // small demo: the alien bouncing on a platform
    const demoPlatform = { x: width / 2 - PLATFORM_W / 2, y: 380, w: PLATFORM_W, h: PLATFORM_H, type: "normal" };
    drawPlatformSprite(demoPlatform);
    const bounce = abs(sin(frameCount * 0.05));
    const demoY = demoPlatform.y - 30 - bounce * 110;
    const demoVy = cos(frameCount * 0.05) > 0 ? -8 : 8;
    drawPlayerSprite(width / 2 - 15, demoY, 30, 1, demoVy);

    // platform legend
    drawLegend(455);

    // controls
    drawTextCentered("Move:  ← →   or   A / D", 520, 18, "#FFFFFF");
    if (frameCount % 60 < 40) {
        textStyle(BOLD);
        drawTextCentered("Press SPACE to start", 560, 22, "#FFE066");
        textStyle(NORMAL);
    }

    if (highScore > 0) {
        drawTextCentered("Best: " + highScore, 240, 18, "#FFE066");
    }
}

function drawLegend(y) {
    const items = [
        { type: "normal", label: "Normal" },
        { type: "moving", label: "Moving", axis: "x" },
        { type: "breaking", label: "Breaking", broken: false }
    ];
    const gap = 160;
    const startX = width / 2 - gap;

    for (let i = 0; i < items.length; i++) {
        const cx = startX + i * gap;
        const p = { x: cx - 35, y: y - 18, w: 70, h: 14, type: items[i].type, axis: items[i].axis, broken: false };
        drawPlatformSprite(p);
        noStroke();
        fill("#B8C1D1");
        textAlign(CENTER, CENTER);
        textSize(13);
        text(items[i].label, cx, y + 8);
    }
}

function drawScore(score) {
    const label = "Score: " + score;
    textSize(18);
    textStyle(BOLD);
    noStroke();
    fill(0, 0, 0, 120);
    rect(10, 10, textWidth(label) + 20, 36, 8);
    fill("#FFFFFF");
    textAlign(LEFT, CENTER);
    text(label, 20, 28);
    textStyle(NORMAL);
}

function drawGameOverScreen(score, highScore, isNewRecord) {
    // dark overlay on top of the last game frame
    noStroke();
    fill(5, 7, 15, 190);
    rect(0, 0, width, height);

    // panel
    fill("#1b1f4b");
    stroke("#5BE37D");
    strokeWeight(2);
    rect(width / 2 - 180, 150, 360, 300, 16);

    textStyle(BOLD);
    drawTextCentered("GAME OVER", 205, 44, "#FF6B6B");
    textStyle(NORMAL);

    drawTextCentered("Score", 260, 18, "#B8C1D1");
    textStyle(BOLD);
    drawTextCentered(score, 292, 40, "#FFFFFF");
    textStyle(NORMAL);
    drawTextCentered("Best: " + highScore, 335, 18, "#FFE066");

    if (isNewRecord) {
        textStyle(BOLD);
        drawTextCentered("NEW RECORD!", 365, 20, "#5BE37D");
        textStyle(NORMAL);
    }

    drawTextCentered("Press R or SPACE to play again", 405, 17, "#FFFFFF");
    drawTextCentered("Press M for the menu", 430, 15, "#B8C1D1");
}
