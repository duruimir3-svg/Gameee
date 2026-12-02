function setup() {
    createCanvas(600, 600);
    player = new Player(width / 2, height / 2);
}

function draw() {
    background(220);

    player.update();
    player.draw();
}

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = 4;
        this.size = 30;
    }

    update() {
        let mvmt = createVector(0, 0);

        if (keyIsDown(65)) {
            mvmt.x -= 1;
        }

        if (keyIsDown(68)) {
            mvmt.x += 1;
        }

        if (keyIsDown(87)) {
            mvmt.y -= 1;
        }

        if (keyIsDown(83)) {
            mvmt.y += 1;
        }

        mvmt.setMag(this.speed);

        this.x += mvmt.x;
        this.y += mvmt.y;

        this.x = constrain(this.x, 0, width - this.size);
        this.y = constrain(this.y, 0, height - this.size);
    }

    draw() {
        fill(255, 0, 0);
        rect(this.x, this.y, this.size);
    }
}