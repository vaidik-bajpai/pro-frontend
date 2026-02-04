let canvas = document.querySelector("canvas")
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let c = canvas.getContext('2d')

window.onresize = () => location.reload()

let mouse = {x: undefined, y: undefined, radius: 60}
document.addEventListener("mousemove", (e) => {
    console.log("mouse moved")
    const rect = canvas.getBoundingClientRect()
    mouse.x = e.x 
    mouse.y = e.y
})

const ballColors = [
    // Grays
    "rgba(220, 220, 220, 1)", // light gray
    "rgba(160, 160, 160, 1)", // medium gray
    "rgba(90, 90, 90, 1)",    // dark gray

    // Indigos
    "rgba(92, 107, 192, 1)",  // soft indigo
    "rgba(63, 81, 181, 1)",   // classic indigo
    "rgba(48, 63, 159, 1)"    // deep indigo
];



class Circle {
    constructor(x, y, dx, dy, radius, color = 0) {
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.radius = radius;
        this.color = color;
        this.originalRadius = radius;
    }

    draw = () => {
        c.beginPath()
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false)
        c.fillStyle = ballColors[this.color]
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

        if(mouse.x - this.x < mouse.radius &&
            mouse.y - this.y > -mouse.radius &&
            mouse.y - this.y < mouse.radius &&
            mouse.x - this.x > -mouse.radius
        ) {
            this.radius = 50;
        } else if(this.radius > this.originalRadius) {
            this.radius--;
        }

        this.x += this.dx
        this.y += this.dy

        this.draw()
    }
}

const balls = []
const populateWithCircles = () => {
    for(let i = 0; i < 1000; i++) {
        const circ = new Circle(
            Math.random() * (window.innerWidth - 40 * 2) + 40,
            Math.random() * (window.innerHeight - 40 * 2) + 40,
            Math.random() - 0.5,
            Math.random() - 0.5,
            Math.random() * 20,
            Math.floor(Math.random() * ballColors.length)
        )

        balls.push(circ)
    }
}

const animate = () => {
    c.clearRect(0, 0, window.innerWidth, window.innerHeight)
    balls.map((ball) => ball.update())
    // displayMouseRad()
    requestAnimationFrame(animate)
}

// +=================+ DEBUGGING +====================+
// const displayMouseRad = () => {
//     c.beginPath()
//     c.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2, false)
//     c.fillStyle = "rgba(255, 204, 102, 0.2)"
//     c.fill()
//     c.closePath() 
// }


populateWithCircles()
animate()

console.log("tut 3")