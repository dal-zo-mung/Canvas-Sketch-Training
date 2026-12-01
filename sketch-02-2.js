const canvasSketch = require('canvas-sketch');
const math = require('canvas-sketch-util/math');
const random = require('canvas-sketch-util/random')

const settings = {
  dimensions: [ 1080, 1080 ]
};

const sketch = () => {
  // inner function
  return ({ context, width, height }) => {
    context.fillStyle = 'white';
    context.fillRect(0, 0, width, height);

    context.fillStyle = 'black';
    // const cx = width * 0.5; // center of the canvas page
    // const cy = height * 0.5;

    const cx = 0; // left side conner
    const cy = 0;
    // const cx = height; // below left side conner
    // const cy = 0;
    // const cx = right; // below right side conner
    // const cy = hegiht;
    // const cx = width; // rigth side conner
    // const cy = 0;
    const w = width * 0.01; 
    const h = height * 0.1;

    const num = 40;
    const radius = width * 0.3;

    context.save();
    context.beginPath();
    context.fillStyle = 'Purple';
    context.arc(cx, cy, 25, 0, Math.PI*2);
    context.fill();
    context.restore();

    for(let i = 0; i <num; i++){
      const slice = math.degToRad(360/num);
      const angle = slice * i;

      let x = cx + radius * Math.sin(angle);  
      let y = cy + radius * Math.cos(angle); 

      context.save();
      context.beginPath();
      context.fillStyle = 'blue';
      context.translate(x, y);
      context.rotate(-angle);
      context.scale(random.range(0.1, 2), random.range(0.2, 0.5));

      context.beginPath();
      context.rect(-w *0.5, random.range(0, -h * 0.5), w, h);
      context.fill();
      context.restore();

      context.save();
      context.translate(cx, cy);
      context.rotate(-angle);

      context.lineWidth = random.range(5, 20);
      context.beginPath();
      context.strokeStyle = 'red';
    //   context.arc(0, 0, radius * random.range(0.7, 1.3), slice * -0.3, slice *0.3);
      context.arc(0, 0, radius * random.range(0.7, 1.3), slice * random.range( 1, -8), slice * random.range(1,4 ));
      context.stroke();
      context.restore();
    }
  };
};

canvasSketch(sketch, settings);
