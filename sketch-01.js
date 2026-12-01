const canvasSketch = require('canvas-sketch');

const settings = {
  dimensions: [ 1080, 1080 ]
  // dimensions: 'A4',
  // pixelsPerInch: 300,
  // orientation: 'landscape'
};

// sketch is an function
const sketch = () => {

  /* Canvas Drawing Context -> canvas-sketch က ဒီ function ကို ခေါ်တဲ့အခါ object တစ်ခု ပေးပါတယ်။
  ဒါကြောင့် context က ကိုယ်တိုင် create လုပ်ထားတာမဟုတ်ဘဲ canvas-sketch က ပေးလိုက်တာပါ။ */
  return ({ context, width, height }) => {
    // drawing a big white rectangle as a background for canvas.
    context.fillStyle = 'white';
    context.fillRect(0, 0, width, height);
    context.lineWidth = width *0.01
        const w = width*0.10;
        const h = height * 0.10;
        const gap = width * 0.03;
        const ix = width * 0.17;
        const iy = height * 0.017;
        
        const off = width * 0.02
        let x, y;

        for(let column = 0; column<5; column++){
            for(let row = 0; row<5; row++){

                x = ix + ( w +  gap ) * column;
                y = iy + (h + gap) * row;

                context.beginPath();
                context.rect(x, y, w, h);
                context.stroke();

                // let inner = 8;
                // let reduce = 17;
                // context.beginPath();
                // context.lineWidth=4;
                // context.rect(x+inner, y+inner, w-reduce, h-reduce);
                // context.stroke();
                
                // if(column > 0 && column <4){   
                //     context.beginPath();
                //     context.lineWidth=4;
                //     context.rect(x+inner, y+inner, w-reduce, h-reduce);
                //     context.stroke();
                // }

                // Math.random fucntion logic for fun
                if(Math.random()>0.5){   
                    context.beginPath();
                    context.rect(x+off/2, y+off/2, w-off, h-off);
                    context.stroke();
                }
            }
        }
  };
};

// Calling the library "canvasSketch" and calling as parameter for function and object.
canvasSketch(sketch, settings);
