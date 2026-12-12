

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = 5;
        this.size = 30;

        this.vy = 0;           
        this.gravity = 0.4;
        this.jumpForce = -11;  
        
        this.facing = 1;       
    }

    jump() {
        this.vy = this.jumpForce;
    }

    update() {
        let dir = 0;

        if (keyIsDown(65) || keyIsDown(LEFT_ARROW)) {   
            dir -= 1;
        }

        if (keyIsDown(68) || keyIsDown(RIGHT_ARROW)) {  
            dir += 1;
        }

        this.x += dir * this.speed;
        if (dir !== 0) {
            this.facing = dir;
        }

        // wrap around the screen edges
        if (this.x > width) {
            this.x = -this.size;
        }
        if (this.x < -this.size) {
            this.x = width;
        }

        // gravity
        this.vy += this.gravity;
        this.y += this.vy;
    }

    draw() {
        drawPlayerSprite(this.x, this.y, this.size, this.facing, this.vy);
    }
}
