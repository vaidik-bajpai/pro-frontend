

// select the canvas element and resize using JS
var canvas = document.querySelector("canvas");
canvas.width = window.innerWidth
canvas.height = window.innerHeight
canvas.setAttribute('tabindex', '0'); 
canvas.focus();

var ctx = canvas.getContext("2d")


class Player {
    constructor(x, y, width, height, color = '#00f') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.speed = 10;
    }

    clear(ctx) {
        ctx.clearRect(this.x, this.y, this.width, this.height)
    }
    
    moveUp() {
        this.y = Math.max(0, this.y - this.speed);
    }
    
    moveDown() {
        this.y = Math.min(canvas.height - this.height, this.y + this.speed);
    }
    
    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
    
    update(ctx) {
        this.draw(ctx);
    }
}

class Ball {
    constructor(x, y, radius, color = "#fff") {
        this.x = x;
        this.y = y;
        this.radius = radius;  
        this.color = color;
        this.vx = (Math.random() - 0.5) * 10; 
        this.vy = (Math.random() - 0.5) * 10;
    }

    move() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.y - this.radius <= 0 || this.y + this.radius >= canvas.height) {
            this.vy *= -1;
        }

        if (this.x - this.radius <= p1.x + p1.width && 
            this.y > p1.y && this.y < p1.y + p1.height) {
            this.vx *= -1;
        }
        if (this.x + this.radius >= p2.x && 
            this.y > p2.y && this.y < p2.y + p2.height) {
            this.vx *= -1;
        }
    }

    draw(ctx) {
        if(this.x > canvas.width || this.x < 0) {
            alert("point")
            init()
            return
        }
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }

    update(ctx) {
        this.move();
        this.draw(ctx);
    }
}

let p1, p2, ball;
const keys = {}

function init() {
    p1 = new Player(40, 40, 40, 160)
    p2 = new Player(window.innerWidth - 60, 40, 40, 160, "red")
    ball = new Ball(canvas.width / 2, canvas.height / 2, 10, "#000");

    p1.draw(ctx)
    p2.draw(ctx)

    document.addEventListener("keydown", (e) => {
        keys[e.key] = true
        e.preventDefault()
    })

    document.addEventListener("keyup", (e) => {
        keys[e.key] = false
        e.preventDefault()
    })
}

function updatePlayers() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    if(keys["ArrowUp"]) p2.moveUp()
    if(keys["ArrowDown"]) p2.moveDown()
    if(keys["w"]) p1.moveUp()
    if(keys["s"]) p1.moveDown()

    ball.update(ctx)
    p1.draw(ctx)
    p2.draw(ctx)
}

function gameLoop() {
    updatePlayers()
    requestAnimationFrame(gameLoop)
}

init()
gameLoop()

console.log("canvas tutorial one")