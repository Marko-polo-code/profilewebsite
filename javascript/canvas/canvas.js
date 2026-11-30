import { currentTheme } from '../black-theme.js';
import { Ball } from './Ball.js'

// set up canvas

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

const hero = canvas.parentElement;

// Size the canvas to the hero section only, so the balls never float over the text below it
let width, height;

function resizeCanvas() {
  width = canvas.width = document.documentElement.clientWidth;
  height = canvas.height = hero.offsetHeight;
}

resizeCanvas();

// function to generate random number

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// function to generate random RGB color value

function randomRGB() {
  return `rgb(${random(0, 255)},${random(0, 255)},${random(0, 255)})`;
}

// Function to update the canvas background color based on the current theme

function updateCanvasBackgroundColor() {
  // Set the canvas background color based on the current theme
  ctx.fillStyle = currentTheme === "black-theme" ? 'rgb(28, 28, 28)' : '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

const balls = [];

while (balls.length < 30) {
   const size = random(10,20);
   const ball = new Ball(
      // ball position always drawn at least one ball width
      // away from the edge of the canvas, to avoid drawing errors
      random(0 + size,width - size),
      random(0 + size,height - size),
      random(-7,7),
      random(-7,7),
      randomRGB(),
      size
   );

  balls.push(ball);
}

function loop() {
   updateCanvasBackgroundColor();

   for (const ball of balls) {
     ball.draw();
     ball.update();
     ball.collisionDetect();
   }

   requestAnimationFrame(loop);
}

window.addEventListener('resize', () => {
  resizeCanvas();
  // keep balls inside the new bounds
  for (const ball of balls) {
    ball.x = Math.min(Math.max(ball.x, ball.size), width - ball.size);
    ball.y = Math.min(Math.max(ball.y, ball.size), height - ball.size);
  }
  updateCanvasBackgroundColor();
});

loop();

export { updateCanvasBackgroundColor, ctx, width, height, balls, randomRGB };
