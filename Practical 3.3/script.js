let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, rocket, ufos = [ ];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 

  let camera = document.querySelector("a-camera");
  let cursor = document.createElement("a-cursor");
  cursor.setAttribute("color", "white");
  camera.append(cursor);
  new WaterGun(camera);

  rocket = new Rocket(0, 6.5, -20);
  rocket.obj.setAttribute("scale", {x:5, y:5, z:5});
  rocket.dy = 0.1;   

  let cones = new CozyCones(-42, 0, -12);
  cones.obj.setAttribute("scale", {x:4, y:4, z:4});
  cones.obj.setAttribute("rotation", {x:0, y:90, z:0});

  let tires = new TireShop(26, 0, 0);
  tires.obj.setAttribute("rotation", {x:0, y:-90, z:0});

  let cafe = new Cafe(34, 0, -32);
  cafe.obj.setAttribute("rotation", {x:0, y:-90, z:0});

  new Wall(0, -55, 104, 2);    
  new Wall(0, 47, 104, 2);     
  new Wall(-51, -4, 2, 104);   
  new Wall(51, -4, 2, 104);    

  new Tower(-51, -55);
  new Tower(51, -55);
  new Tower(-51, 47);
  new Tower(51, 47);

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