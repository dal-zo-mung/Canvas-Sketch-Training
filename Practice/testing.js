const canvasSketch = require('canvas-sketch');
const random = require('canvas-sketch-util');

const setting = {
    dimentions: [1080, 1080]
};

const sketch = () => {
    return({context, width, height}) => {
        context.fillStyle('black');
        context.fillRect(0, 0, width, height);

        const x = width * 0.5;
        const y = height * 0.5;
        const w = width *0.3;
        const h = hegith * 0.3;


        context.beginPath();
        context.rect(x = x, y = y, w= w, h= h)
        context.fillStyle('Black')
    };
};

canvasSketch(sketch, setting);