var canvas = document.querySelector("canvas")
canvas.width = window.innerWidth
canvas.height = window.innerHeight

var c = canvas.getContext('2d')

class Circle {
    constructor(x, y, dx, dy, radius, r, g, b, a) {
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.radius = radius
        this.r = r;
        this.g = g;
        this.b = b;
        this.a = a;
    }

    draw = () => {
        c.beginPath()
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false)
        c.fillStyle = `rgba(${this.r},${this.g},${this.b},${this.a})`
        c.fill()
        c.closePath()
    }

    update = () => {    
        if(this.x - this.radius < 0 || this.x + this.radius > window.innerWidth) {
            this.dx = -this.dx
        }

        if(this.y - this.radius < 0 || this.y + this.radius > window.innerHeight) {
            this.dy = -this.dy
        }

        this.x += this.dx
        this.y += this.dy

        this.draw()
    }
}

const balls=[];

for(let i = 0; i < 400; i++){
    const ball = new Circle(
        Math.random() * (window.innerWidth - 40 * 2) + 40,
        Math.random() * (window.innerHeight - 40 * 2) + 40,
        Math.random() - 0.5,
        Math.random() - 0.5,
        40,
        Math.random() * 255,
        Math.random() * 255,
        Math.random() * 255,
        Math.random(),
    )
    balls.push(ball)
}

const animate = () => {
    c.clearRect(0, 0, window.innerWidth, window.innerHeight)
    balls.map((ball) => ball.update())
    requestAnimationFrame(animate)
}

animate()

console.log("javascript file loading for tut 2")