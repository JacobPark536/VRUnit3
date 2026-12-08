let scene, rockets = [], ufos = [];
let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")

  for(let x = -12; x <= 12; x += 3){
    rockets.push(new Rocket(x, 1.5, -10));
    rockets.push(new Rocket(x, 1.5, -6));
  }

  for(let i = 0; i < 20; i++){
    ufos.push(new UFO(rnd(-25,25), rnd(12,25), rnd(-30,-12)));
  }

  loop();
})

function loop(){
  for(let rocket of rockets){
    rocket.launch();
  }
  for(let ufo of ufos){
    ufo.invade();
  }

  window.requestAnimationFrame(loop);
}