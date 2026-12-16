class Rocket{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = rnd(1,5) / 100;   

    this.obj = document.createElement("a-entity");

    let body = document.createElement("a-cylinder");
    body.setAttribute("radius", 0.5);
    body.setAttribute("height", 2);
    body.setAttribute("color", "white");
    this.obj.append(body);

    let stripe = document.createElement("a-cylinder");
    stripe.setAttribute("position", {x:0, y:-0.5, z:0});
    stripe.setAttribute("radius", 0.51);
    stripe.setAttribute("height", 0.25);
    stripe.setAttribute("color", "red");
    this.obj.append(stripe);

    let nose = document.createElement("a-cone");
    nose.setAttribute("position", {x:0, y:1.5, z:0});
    nose.setAttribute("radius-bottom", 0.5);
    nose.setAttribute("radius-top", 0);
    nose.setAttribute("height", 1);
    nose.setAttribute("color", "red");
    this.obj.append(nose);

    let rim = document.createElement("a-sphere");
    rim.setAttribute("position", {x:0, y:0.4, z:0.4});
    rim.setAttribute("radius", 0.27);
    rim.setAttribute("color", "gray");
    this.obj.append(rim);

    let win = document.createElement("a-sphere");
    win.setAttribute("position", {x:0, y:0.4, z:0.45});
    win.setAttribute("radius", 0.2);
    win.setAttribute("color", "lightblue");
    this.obj.append(win);

    for(let i = 0; i < 4; i++){
      let holder = document.createElement("a-entity");
      holder.setAttribute("rotation", {x:0, y:i*90, z:0});

      let fin = document.createElement("a-box");
      fin.setAttribute("position", {x:0.65, y:-0.8, z:0});
      fin.setAttribute("width", 0.5);
      fin.setAttribute("height", 0.9);
      fin.setAttribute("depth", 0.1);
      fin.setAttribute("rotation", {x:0, y:0, z:-15});
      fin.setAttribute("color", "red");
      holder.append(fin);

      this.obj.append(holder);
    }

    let nozzle = document.createElement("a-cylinder");
    nozzle.setAttribute("position", {x:0, y:-1.1, z:0});
    nozzle.setAttribute("radius", 0.3);
    nozzle.setAttribute("height", 0.25);
    nozzle.setAttribute("color", "dimgray");
    this.obj.append(nozzle);

    let flame = document.createElement("a-cone");
    flame.setAttribute("position", {x:0, y:-1.8, z:0});
    flame.setAttribute("radius-bottom", 0);
    flame.setAttribute("radius-top", 0.35);
    flame.setAttribute("height", 1.2);
    flame.setAttribute("color", "orange");
    this.obj.append(flame);

    let core = document.createElement("a-cone");
    core.setAttribute("position", {x:0, y:-1.6, z:0});
    core.setAttribute("radius-bottom", 0);
    core.setAttribute("radius-top", 0.2);
    core.setAttribute("height", 0.8);
    core.setAttribute("color", "yellow");
    this.obj.append(core);

    this.obj.setAttribute("position", {x:x, y:y, z:z});
    scene.append(this.obj);
  }

  launch(){
    this.y += this.dy;
    this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z});
  }
}
