const canvasSketch = require('canvas-sketch');

const settings = () => {
    dimensions: [1080, 1080]
    animate: true
}

const sketch = ()=> {
    return ({}) => {
        context.fillStyle = 'black';
        context.fillRect(0, 0, width, height);
        
        
    }
}