const canvasSketch = require('canvas-sketch');
const random = require('canvas-sketch-util/random');

// This is an object with a single property called dimensions. 
// We can tell it's an object because it is wrapped in curly braces {}.
const settings = {
  dimensions: [ 1080, 1080 ]
};

const sketch = ({width, height }) => {
  const agents = [];

  for(let i = 0; i < 40; i++){
    const x = random.range(0, width);
    const y = random.range(0, height);

    agents.push(new Agent(x,y));
  }

  return ({ context, width, height }) => {
    context.fillStyle = 'white';
    context.fillRect(0, 0, width, height);

    // OBJECT
    // this is an object with three properties, x, y, radius.
    // const points = { x: 800, y: 400, radius: 10 };

    // object with using class
    // const agentA = new Agent(800, 400);
    // const agentB = new Agent(300, 700);

    agents.forEach(agent => {
      agent.draw(context);
    });
  };
};

canvasSketch(sketch, settings);

// ClASS
class Point {
  // this is a class with a constructor method. 
  // The constructor method is called when we create a new instance of the class.
  // Adding parameters to the constructor method allows us to pass in values when we create a new instance of the class.
  constructor(x, y){
    this.x = x; // properties
    this.y = y; 
  }
};
class Agent{
  constructor(x, y){
    this.pos = new Point(x,y);
    this.radius = 10;
  }
  draw(context) {
    context.fillStyle = 'black';
    context.beginPath();
    context.arc(this.pos.x, this.pos.y, this.radius, 0, Math.PI * 2);
    context.fill();
  }
};