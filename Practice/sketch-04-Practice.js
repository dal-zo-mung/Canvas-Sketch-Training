const canvasSketch = require('canvas-sketch');

const settings = {
    dimensions: [1080, 1080]
};

const sketch = () => {
    return({context, width, height }) => {
        context.fillStyle = 'white';
        context.fillRect(0, 0, width, height);

        const cols = 10;
        const rows = 10;
        const numCells = cols * rows;

        const gridw = width  * 0.8; // 864
        const gridh = height * 0.8; // 864
        const cellw = gridw / cols; // 86.4
        const cellh = gridh / rows; // 86.4
        const margx = (width  - gridw) * 0.5; // 214
        const margy = (height - gridh) * 0.5; // 214

        for(let i = 0; i < numCells; i++){
            const col = i % cols; // 0,1,2,3,4,5,6,7,8,9
            const row = Math.floor(i/cols); // 0,1,2,3,4

            const x = col * cellw; // col * 86.4
            const y = row * cellh; // row * 86.4
            const w = cellw * 0.8; //
            const h = cellh * 0.8;

            context.save();
            context.translate(x,y);
            context.translate(margx, margy);
            context.translate(cellw * 0.5, cellh * 0.5);

            context.lineWidth = '5';

            context.beginPath();
            context.moveTo(w * -0.5, 0);
            context.lineTo(w * 0.5, 0);
            context.stroke(); 

            context.restore();
        }
    }
};

canvasSketch(sketch, settings);