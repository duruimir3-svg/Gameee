
let bgLayer;      
let stars = [];

function initArt() {
    // gradient background 
    bgLayer = createGraphics(width, height);
    const top = color("#0b1026");
    const bottom = color("#2a1b4f");
    bgLayer.noStroke();
    for (let y = 0; y < height; y++) {
        bgLayer.fill(lerpColor(top, bottom, y / height));
        bgLayer.rect(0, y, width, 1);
    }

    stars = [];
    for (let i = 0; i < 90; i++) {
        stars.push({
            x: random(width),
            y: random(height),
            r: random(1, 2.5),
            twinkle: random(TWO_PI)
        });
    }
}

// stars move 
function scrollStars(dy) {
    for (const s of stars) {
        s.y += dy * 0.3;
        if (s.y > height) {
            s.y -= height;
            s.x = random(width);
        }
    }
}

function drawBackground() {
    image(bgLayer, 0, 0);

    noStroke();
    for (const s of stars) {
        const a = 150 + 105 * sin(frameCount * 0.05 + s.twinkle);
        fill(255, 255, 255, a);
        circle(s.x, s.y, s.r * 2);
    }
}


function drawPlayerSprite(x, y, s, facing, vy) {
    push();
    translate(x + s / 2, y + s / 2);

    // stretch when going up, squash when falling fast
    const stretch = constrain(map(vy, -11, 11, 1.12, 0.92), 0.92, 1.12);
    scale(1 / stretch, stretch);

    // antenna
    stroke("#7CFF9B");
    strokeWeight(2);
    line(0, -s * 0.45, facing * 5, -s * 0.8);
    noStroke();
    fill("#FFE066");
    circle(facing * 5, -s * 0.8, 7);

    // feet
    fill("#2F9E50");
    rect(-s * 0.42, s * 0.3, s * 0.32, s * 0.2, 4);
    rect(s * 0.1, s * 0.3, s * 0.32, s * 0.2, 4);

    // body
    fill("#5BE37D");
    rect(-s / 2, -s / 2, s, s * 0.88, s * 0.38);

    // big eye looking 
    fill(255);
    circle(facing * s * 0.1, -s * 0.1, s * 0.52);
    fill("#1b1f4b");
    circle(facing * s * 0.2, -s * 0.1, s * 0.24);
    fill(255);
    circle(facing * s * 0.24, -s * 0.15, s * 0.07);

    pop();
}

function drawPlatformSprite(p) {
    push();
    noStroke();

    if (p.type === "normal") {
        // grey moon rock
        fill("#8E9AAF");
        rect(p.x, p.y, p.w, p.h, 7);
        fill("#B8C1D1");
        rect(p.x + 6, p.y + 2, p.w - 12, 4, 2);
        fill("#6B7690");
        circle(p.x + 18, p.y + 9, 4);
        circle(p.x + 48, p.y + 8, 5);
    } else if (p.type === "moving") {
        // glowing cyan panel 
        fill(61, 214, 245, 60);
        rect(p.x - 3, p.y - 3, p.w + 6, p.h + 6, 9);
        fill("#3DD6F5");
        rect(p.x, p.y, p.w, p.h, 7);
        fill("#0b1026");
        const cx = p.x + p.w / 2;
        const cy = p.y + p.h / 2;
        if (p.axis === "x") {
            triangle(cx - 20, cy, cx - 13, cy - 4, cx - 13, cy + 4);
            triangle(cx + 20, cy, cx + 13, cy - 4, cx + 13, cy + 4);
        } else {
            triangle(cx, cy - 5, cx - 5, cy, cx + 5, cy);
            triangle(cx, cy + 5, cx - 5, cy, cx + 5, cy);
        }
    } else if (p.type === "breaking") {
        if (!p.broken) {
            // orange rock with cracks
            fill("#C9783B");
            rect(p.x, p.y, p.w, p.h, 5);
            stroke("#5A2E10");
            strokeWeight(2);
            noFill();
            beginShape();
            vertex(p.x + p.w / 2 - 3, p.y);
            vertex(p.x + p.w / 2 + 4, p.y + 6);
            vertex(p.x + p.w / 2 - 2, p.y + p.h);
            endShape();
            line(p.x + 14, p.y + 4, p.x + 22, p.y + 9);
            line(p.x + p.w - 14, p.y + 4, p.x + p.w - 20, p.y + 10);
        } else {
            // two halves falling and fading out
            fill(201, 120, 59, p.alpha);
            const half = p.w / 2;
            push();
            translate(p.x + half / 2 - p.tilt * 10, p.y + p.h / 2);
            rotate(-p.tilt);
            rect(-half / 2, -p.h / 2, half - 2, p.h, 5);
            pop();
            push();
            translate(p.x + half * 1.5 + p.tilt * 10, p.y + p.h / 2);
            rotate(p.tilt);
            rect(-half / 2 + 2, -p.h / 2, half - 2, p.h, 5);
            pop();
        }
    }

    pop();
}
