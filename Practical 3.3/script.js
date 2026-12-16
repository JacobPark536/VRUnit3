let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, rocket, ufos = [ ];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 

  rocket = new Rocket(0, 6.5, -20);
  rocket.obj.setAttribute("scale", {x:5, y:5, z:5});
  rocket.dy = 0.1;   

  let cones = new CozyCones(-40, 0, -12);
  cones.obj.setAttribute("rotation", {x:0, y:90, z:0});
  cones.obj.setAttribute("scale", {x:4, y:4, z:4});

  let tires = new TireShop(-17, 0, 30);
  tires.obj.setAttribute("rotation", {x:0, y:0, z:0});

  let cafe = new Cafe(15, 0, 30);
  cafe.obj.setAttribute("rotation", {x:0, y:-90, z:0});

  for(let i = 0; i < 20; i++){
    let x = rnd(-40,40);
    let y = rnd(20,60);
    let z = rnd(-40,40);
    let ufo = new UFO(x,y,z);
    ufo.obj.setAttribute("scale", {x:1.5, y:1.5, z:1.5});
    ufos.push(ufo);
  }

  loop();
})

function loop(){
  rocket.launch();

  for(let ufo of ufos){
    ufo.invade();
  }

  window.requestAnimationFrame( loop );
}