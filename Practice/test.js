
const canvasSketch = require('canvas-sketch');
const random = require('canvas-sketch-util/random');
const math = require('canvas-sketch-util/math');

const settings = {
    dimensions: [1080, 1080],
    animate: true
};

// Color Class
class Color {
    constructor() {
        this.r = random.rangeFloor(0, 256);
        this.g = random.rangeFloor(0, 256);
        this.b = random.rangeFloor(0, 256);
    }

    getColor() {
        return `rgb(${this.r}, ${this.g}, ${this.b})`;
    }
}

// Vector Class
class Vector {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    getDistance(v) {
        const dx = this.x - v.x;
        const dy = this.y - v.y;

        return Math.sqrt(dx * dx + dy * dy);
    }
}

// Agent Class
class Agent {
    constructor(x, y) {
        this.pos = new Vector(x, y);

        this.vel = new Vector(
            random.range(-1, 1),
            random.range(-1, 1)
        );

        this.radius = random.range(4, 12);
    }

    draw(context) {
        context.save();

        context.translate(this.pos.x, this.pos.y);

        context.fillStyle = 'black';
        context.strokeStyle = 'black';
        context.lineWidth = 2;

        context.beginPath();
        context.arc(0, 0, this.radius, 0, Math.PI * 2);
        context.fill();
        context.stroke();

        context.restore();
    }

    update() {
        this.pos.x += this.vel.x;
        this.pos.y += this.vel.y;
    }

    wrap(width, height) {
        if (this.pos.x > width) this.pos.x = 0;
        if (this.pos.x < 0) this.pos.x = width;

        if (this.pos.y > height) this.pos.y = 0;
        if (this.pos.y < 0) this.pos.y = height;
    }
}

// Main Sketch
const sketch = ({ context, width, height }) => {

    const agents = [];
    const connections = {};

    // Create Agents
    for (let i = 0; i < 40; i++) {
        const x = random.range(0, width);
        const y = random.range(0, height);

        agents.push(new Agent(x, y));
    }

    return () => {

        context.fillStyle = 'white';
        context.fillRect(0, 0, width, height);

        // Update and Wrap Agents
        agents.forEach(agent => {
            agent.update();
            agent.wrap(width, height);
        });

        // Connect Agents
        for (let i = 0; i < agents.length; i++) {

            const agent = agents[i];

            for (let j = i + 1; j < agents.length; j++) {

                const other = agents[j];

                const dist = agent.pos.getDistance(other.pos);

                if (dist > 200) continue;

                const key = `${i}-${j}`;

                // Create Color only once per connection
                if (!connections[key]) {
                    connections[key] = new Color();
                }

                context.lineWidth = math.mapRange(
                    dist,
                    0,
                    200,
                    12,
                    1
                );

                context.strokeStyle = connections[key].getColor();

                context.beginPath();

                context.moveTo(agent.pos.x, agent.pos.y);
                context.lineTo(other.pos.x, other.pos.y);

                context.stroke();
            }
        }

        // Draw Agents
        agents.forEach(agent => {
            agent.draw(context);
        });

    };
};

canvasSketch(sketch, settings);
