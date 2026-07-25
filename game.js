const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let player = {
    x:200,
    y:350,
    size:20,
    speed:5
};

function draw(){

ctx.clearRect(0,0,400,700);

// Çim
ctx.fillStyle="#3ba43b";
ctx.fillRect(0,0,400,700);

// Karakter
ctx.fillStyle="blue";
ctx.beginPath();
ctx.arc(player.x,player.y,player.size,0,Math.PI*2);
ctx.fill();

requestAnimationFrame(draw);

}

draw();

window.addEventListener("keydown",(e)=>{

if(e.key=="ArrowUp") player.y-=player.speed;
if(e.key=="ArrowDown") player.y+=player.speed;
if(e.key=="ArrowLeft") player.x-=player.speed;
if(e.key=="ArrowRight") player.x+=player.speed;

});