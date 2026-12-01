const canvasSketch = require('canvas-sketch');
const random = require('canvas-sketch-util/random');
const math = require('canvas-sketch-util/math');

const settings = {
    dimensions: [1080, 1080],
    animate: true
};

const sketch = () => {

    const motion= new Motion();

    return ({context, width, height, time})=>{
        context.fillStyle = 'black';
        context.fillRect(0,0,width, height);

        context.fillStyle = 'white';
        const cx = width * 0.5;
        const cy = height * 0.5;
        const w = width * 0.01;
        const h = height * 0.1;
        const position = motion.update(time,cx, cy);

        const  num = 40;
        const radius = width*0.3;

        context.save();
        context.beginPath();
        context.fillStyle = 'green';
        context.arc(position.x, position.y, 25, 0, Math.PI * 2);
        context.fill();
        context.restore();

        for(let i = 0; i<num; i++){
            const slice = math.degToRad(360/num);
            const angle = slice * i;

            let x = cx + radius * Math.sin(angle);
            let y = cy + radius * Math.cos(angle);

            context.save();
            context.beginPath();
            context.fillStyle = 'Yellow';
            context.translate(x, y);
            context.rotate(angle);
            context.scale(random.range(0.1, 2) , random.range( 0.2, 0.5));

            context.beginPath();
            context.rect(-w * 0.5, random.range(0, -h * 0.5), w, h);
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

class Motion{
    constructor(){
        this.x = 0;
        this.y = 0;
    }
    update(time, cx, cy){
        const radius = 10;
        this.x = cx + Math.sin(time) * radius;
        this.y = cy + Math.cos(time) * radius;

        return {
            x: this.x,
            y: this.y
        };
    }
}

canvasSketch(sketch, settings);