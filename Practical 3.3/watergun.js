class WaterGun{
  constructor(camera){
    this.obj = document.createElement("a-entity");

    let body = document.createElement("a-box");
    body.setAttribute("width", 0.08);
    body.setAttribute("height", 0.1);
    body.setAttribute("depth", 0.35);
    body.setAttribute("color", "orange");
    this.obj.append(body);

    let barrel = document.createElement("a-cylinder");
    barrel.setAttribute("position", {x:0, y:0.01, z:-0.25});
    barrel.setAttribute("rotation", {x:90, y:0, z:0});
    barrel.setAttribute("radius", 0.03);
    barrel.setAttribute("height", 0.2);
    barrel.setAttribute("color", "yellow");
    this.obj.append(barrel);

    let nozzle = document.createElement("a-cylinder");
    nozzle.setAttribute("position", {x:0, y:0.01, z:-0.37});
    nozzle.setAttribute("rotation", {x:90, y:0, z:0});
    nozzle.setAttribute("radius", 0.015);
    nozzle.setAttribute("height", 0.06);
    nozzle.setAttribute("color", "white");
    this.obj.append(nozzle);

    let tank = document.createElement("a-cylinder");
    tank.setAttribute("position", {x:0, y:0.11, z:0});
    tank.setAttribute("rotation", {x:90, y:0, z:0});
    tank.setAttribute("radius", 0.05);
    tank.setAttribute("height", 0.2);
    tank.setAttribute("color", "deepskyblue");
    tank.setAttribute("opacity", 0.7);
    this.obj.append(tank);

    let handle = document.createElement("a-box");
    handle.setAttribute("position", {x:0, y:-0.11, z:0.1});
    handle.setAttribute("rotation", {x:15, y:0, z:0});
    handle.setAttribute("width", 0.05);
    handle.setAttribute("height", 0.13);
    handle.setAttribute("depth", 0.06);
    handle.setAttribute("color", "red");
    this.obj.append(handle);

    let hand = document.createElement("a-sphere");
    hand.setAttribute("position", {x:0, y:-0.14, z:0.11});
    hand.setAttribute("radius", 0.05);
    hand.setAttribute("color", "#f1c27d");
    this.obj.append(hand);

    let arm = document.createElement("a-cylinder");
    arm.setAttribute("position", {x:0, y:-0.26, z:0.27});
    arm.setAttribute("rotation", {x:-53, y:0, z:0});
    arm.setAttribute("radius", 0.035);
    arm.setAttribute("height", 0.4);
    arm.setAttribute("color", "#f1c27d");
    this.obj.append(arm);
    
    this.obj.setAttribute("position", {x:0.25, y:-0.25, z:-0.5});
    this.obj.setAttribute("rotation", {x:0, y:-5, z:0});
    camera.append(this.obj);
  }
}