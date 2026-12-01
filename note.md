
    Note: coding is about giving instructions to a mechine. We both have to speak a common language. Us and the mechine. Now in our case, we're going to speak Javascript and the mechine is going to use the browser as an interpreter.

# VARIABLES and FUNCTION [Variables And Function](/VaraiableAndFunction.html)
- HTML -> Data
- CSS  -> Format
- Javascript -> Behavior

### VARIABLES
- A variable is an reference to a value.

### FUNCTION
- A function is a block of code that performs a task. They can be thought of as actions.
- When we call a function, we are running a chunk of code.
- () -> curely bracket for where we wirte what the fucntion will do.
- For adding 
---

# ARRAY, LOOP, CONDITIONALS, FOREACH LOOP [Array, Loop, other...](/ArrayAndLoopAndconditional.html)

### ARRAY
- Array is a our list value that show in square bracket -> []

### LOOP
- Loop is a chunks of code that run agian and again for a limited number of times.
---

# An Enviroment For Sketching [Sketch-01](/sketch-01.js)
- NPM is a node package manager for javascript and node.js.
- It allows us to install packages and libraries created by the community.

### CANVAS-SKETCH
- is created by Matt DesLauriers, who is an artist and a creative coder.

    To install
    - npm install canvas-sketch
    
    To Run
    - npx canvas-sketch <fileName>

    To create a new sketch file and direct run
    - npx canvas-sketch <fileName>.js --new

    You may see like this code in the new created file.

    const canvasSketch = require('canvas-sketch');

    const settings = {
    dimensions: [ 2048, 2048 ]
    };

    const sketch = () => {
    return ({ context, width, height }) => {
        context.fillStyle = 'white';
        context.fillRect(0, 0, width, height);
    };
    };

    canvasSketch(sketch, settings);
    `

    To save the canvas drew to png
    - npx canvas-sketch <fileName>.js --output=output/01
---
# Translate [sketch-02.js](/sketch-02.js)
- Degree to Radius Equation
    - const degToRad = (degrees) => {return degrees / 180 * Math.PI;};

- Slice Equation
    - const slice = degToRad(360/num);

- Trigonometry
    - Math.sin -> JavaScript has Math - sin geometry fucntion
    - Math.cos -> JavaScript has Math - cos geometry function

### Just using library of the canvas instead of using manual equation [sketch-02-1.js](/sketch-02-1.js)
- Utility functions
    - context.scale() -> Scales the current drawing bigger or smaller
    - overall, for the degtorag or randomRage, we can just use canvas library.
        - To install
            npm install canvas-sketch-util
    - Library functions Usage
        - Math.degToRad
        - Math.random

### Making Real art [sketch-02-2.js](/sketch-02-2.js)
- Used lilbrary
    - From "canvas-sketch-util" library:
        - "canvas-setch-util/random"
            - random.rage( min , max )
        - "canvas-sketch-util/math"
            - math.degToRad(40)

---

# OBJECT & CLASS  [sketch-03.js](/sketch-03.js)
### OBJECT 
    Context is a good example of an object.
        - it has properties like context.FillStyle and methods like context.FillRect
       
###  CLASSES
    Classes are recipes for creating objects
        - whenever we need multiple instances of object with the same properties,
          we can use classes to create them.

    Class names usually usaully start with an uppercase letter.
        - Like this:
- `class Point{ constructor()};` 
---

    this
        - 'this' means pointing the his own scope of object

# lines [sketch-03-2.js](/sketch-03-2.js)
### The distance between them. ( The Pythagoras theorem ).
- PYTHAGOREAN THEOREM
    - 

# Sketch Noise [sketch-04.js](/sketch-04.js)
### Making Grides

### NOISE

### GUI
