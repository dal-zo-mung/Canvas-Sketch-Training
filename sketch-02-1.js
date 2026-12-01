const canvasSketch = require('canvas-sketch');
const math = require('canvas-sketch-util/math');
const random = require('canvas-sketch-util/random')

const settings = {
  dimensions: [ 1080, 1080 ]
};
// Now, we have library for Math -> degree to radian and randomRage, so just command out them!
// const degToRad = (degrees) => { 
//   return degrees / 180 * Math.PI;
// };
// const randomRange = (min,max) => {
//   return Math.random()*(max-min) + min
// }

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = 'white';
    context.fillRect(0, 0, width, height);

    context.fillStyle = 'black';

    //မူရင်း width နဲ့ height value က 1080 ဖြစ်ပါတယ်။ အဲ့တာကို အပေါ်က က settings object မှာ သတ်မှတ်ထားပါတယ်။ 
    //အဲ့တာကို အောက်က code မှာပြန် အသုံးပြုပြီး * 0.5 နဲ့ တစ်ဝက်ခွဲ ထားပါတယ်။ ဆိုတော့ 540 ဖြစ်ပါမယ်။ 
    const cx = width * 0.5;
    const cy = height * 0.5;
    //အပေါ်က မူရင်း width, height value ကိုဘဲယူထားတာပါ။ 1080 * 0.5 = 540
    const w = width * 0.01; 
    const h = height * 0.1;

    const num = 12;
    const radius = width * 0.3;

    for(let i = 0; i <num; i++){
      const slice = math.degToRad(360/num);
      const angle = slice * i;

      let x = cx + radius * Math.sin(angle);  
      let y = cy + radius * Math.cos(angle); 
      context.save();
      context.beginPath();
      // context.translate(cx, cy);
      
      // x = 0 က ဘယ်ဘက်အစွန်း
      // y = 0 က အပေါ်ဘက်အစွန်း
      // x တိုးရင် ညာဘက်ကို ရွှေ့တယ်။
      // y တိုးရင် အောက်ဘက်ကို ရွှေ့တယ်။
      context.translate(x, y); // နေရာရွေ့ခြင်း
      context.rotate(-angle);
      //	Scales the current drawing bigger or smaller
      // context.scale(2,2)
      // context.scale(Math.random() * (3-1)+1, 1)
      context.scale(random.range(1, 4), 1)

      context.beginPath();
      context.rect(-w *0.5, -h * 0.5, w, h);
      context.fill();
      context.restore(); 
    }
  };
};
x``
canvasSketch(sketch, settings);
