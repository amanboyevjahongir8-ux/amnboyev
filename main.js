

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;
const timeEl = document.getElementById('time');
let keys = {};
window.addEventListener('keydown', e=>keys[e.code]=true);
window.addEventListener('keyup', e=>keys[e.code]=false);


const car = {
x: 120, y: 380, w:40, h:70, angle: -Math.PI/2, speed:0, maxSpeed:6, accel:0.12, friction:0.02, steer:0
};const parking = {x:420,y:90,w:100,h:60};
let start = Date.now();


function update(dt){
if(keys['ArrowLeft']||keys['KeyA']) car.steer = -0.035;
else if(keys['ArrowRight']||keys['KeyD']) car.steer = 0.035;
else car.steer = 0;


if(keys['ArrowUp']||keys['KeyW']) car.speed = Math.min(car.maxSpeed, car.speed + car.accel);
else if(keys['ArrowDown']||keys['KeyS']) car.speed = Math.max(-2, car.speed - car.accel*1.5);
else car.speed *= (1 - car.friction);


const handbrake = keys['Space'];
let driftFactor = handbrake ? 0.9 : 0.98;


car.angle += car.steer * (car.speed / car.maxSpeed);


const vx = Math.cos(car.angle) * car.speed;
const vy = Math.sin(car.angle) * car.speed;


car.x += vx;
car.y += vy;


car.speed *= driftFactor;


car.x = Math.max(20, Math.min(W-20, car.x));
car.y = Math.max(20, Math.min(H-20, car.y));


timeEl.textContent = ((Date.now()-start)/1000).toFixed(1);
}function draw(){
ctx.clearRect(0,0,W,H);
ctx.fillStyle = '#0b1622'; ctx.fillRect(0,0,W,H);
ctx.fillStyle = 'rgba(59,130,246,0.25)'; ctx.fillRect(parking.x,parking.y,parking.w,parking.h);
ctx.strokeStyle = '#3b82f6'; ctx.strokeRect(parking.x,parking.y,parking.w,parking.h);



ctx.save(); ctx.translate(car.x,car.y); ctx.rotate(car.angle);

ctx.fillStyle = '#ef4444';
roundRect(ctx,-car.w/2,-car.h/2,car.w,car.h,6,true,false);

ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(-car.w/4,-car.h/4,car.w/2,car.h/6);
ctx.restore();



ctx.fillStyle = '#cfe8ff'; ctx.font='14px Arial'; ctx.fillText('Use Arrow keys/WASD. Space = handbrake (drift). Park inside blue box.', 12, H-8);
}function roundRect(ctx,x,y,w,h,r,fill,stroke){ if(!r) r=4; ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); if(fill) ctx.fill(); if(stroke) ctx.stroke(); }


function loop(ts){ update(0); draw(); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
