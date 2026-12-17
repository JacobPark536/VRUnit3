class CozyCones{
  constructor(x,y,z){
    this.obj = document.createElement("a-entity");

    for(let i = 0; i < 4; i++){
      let cone = document.createElement("a-cone");
      cone.setAttribute("position", {x:i*3 - 4.5, y:1.5, z:0});
      cone.setAttribute("radius-bottom", 1.2);
      cone.setAttribute("radius-top", 0);
      cone.setAttribute("height", 3);
      cone.setAttribute("color", "orange");
      this.obj.append(cone);

      let stripe = document.createElement("a-cylinder");
      stripe.setAttribute("position", {x:i*3 - 4.5, y:1, z:0});
      stripe.setAttribute("radius", 0.82);
      stripe.setAttribute("height", 0.2);
      stripe.setAttribute("color", "white");
      this.obj.append(stripe);

      let door = document.createElement("a-box");
      door.setAttribute("position", {x:i*3 - 4.5, y:0.5, z:1});
      door.setAttribute("width", 0.5);
      door.setAttribute("height", 1);
      door.setAttribute("depth", 0.1);
      door.setAttribute("color", "saddlebrown");
      this.obj.append(door);
    }

    this.obj.setAttribute("scale", {x:2, y:2, z:2});
    this.obj.setAttribute("position", {x:x, y:y, z:z});
    scene.append(this.obj);
  }
}

class TireShop{
  constructor(x,y,z){
    this.obj = document.createElement("a-entity");

    let building = document.createElement("a-box");
    building.setAttribute("position", {x:0, y:1.5, z:0});
    building.setAttribute("width", 6);
    building.setAttribute("height", 3);
    building.setAttribute("depth", 4);
    building.setAttribute("color", "tan");
    this.obj.append(building);

    let roof = document.createElement("a-box");
    roof.setAttribute("position", {x:0, y:3.1, z:0});
    roof.setAttribute("width", 6.4);
    roof.setAttribute("height", 0.2);
    roof.setAttribute("depth", 4.4);
    roof.setAttribute("color", "firebrick");
    this.obj.append(roof);

    for(let i = 0; i < 6; i++){
      let tire = document.createElement("a-torus");
      tire.setAttribute("position", {x:4.5 + i*0.2, y:0.25 + i*0.5, z:0});
      tire.setAttribute("rotation", {x:90, y:0, z:0});
      tire.setAttribute("radius", 0.9);
      tire.setAttribute("radius-tubular", 0.25);
      tire.setAttribute("color", "black");
      this.obj.append(tire);
    }

    this.obj.setAttribute("scale", {x:2, y:2, z:2});
    this.obj.setAttribute("position", {x:x, y:y, z:z});
    scene.append(this.obj);
  }
}

class Cafe{
  constructor(x,y,z){
    this.obj = document.createElement("a-entity");

    let building = document.createElement("a-box");
    building.setAttribute("position", {x:0, y:1.5, z:0});
    building.setAttribute("width", 9);
    building.setAttribute("height", 3);
    building.setAttribute("depth", 5);
    building.setAttribute("color", "teal");
    this.obj.append(building);

    let roof = document.createElement("a-box");
    roof.setAttribute("position", {x:0, y:3.15, z:0});
    roof.setAttribute("width", 9.6);
    roof.setAttribute("height", 0.3);
    roof.setAttribute("depth", 5.6);
    roof.setAttribute("color", "purple");
    this.obj.append(roof);

    for(let i = -1; i <= 1; i += 2){
      let win = document.createElement("a-box");
      win.setAttribute("position", {x:i*2.5, y:1.6, z:2.55});
      win.setAttribute("width", 2.5);
      win.setAttribute("height", 1.2);
      win.setAttribute("depth", 0.1);
      win.setAttribute("color", "lightblue");
      this.obj.append(win);
    }

    let pole = document.createElement("a-cylinder");
    pole.setAttribute("position", {x:0, y:3.5, z:3});
    pole.setAttribute("radius", 0.1);
    pole.setAttribute("height", 7);
    pole.setAttribute("color", "gray");
    this.obj.append(pole);

    let sign = document.createElement("a-box");
    sign.setAttribute("position", {x:0, y:7.2, z:3});
    sign.setAttribute("width", 4);
    sign.setAttribute("height", 1.5);
    sign.setAttribute("depth", 0.2);
    sign.setAttribute("color", "hotpink");
    this.obj.append(sign);

    this.obj.setAttribute("scale", {x:2, y:2, z:2});
    this.obj.setAttribute("position", {x:x, y:y, z:z});
    scene.append(this.obj);
  }
}

class Wall{
  constructor(x,z,width,depth){
    this.obj = document.createElement("a-entity");

    let wall = document.createElement("a-box");
    wall.setAttribute("position", {x:0, y:20, z:0});
    wall.setAttribute("width", width);
    wall.setAttribute("height", 40);
    wall.setAttribute("depth", depth);
    wall.setAttribute("color", "gray");
    this.obj.append(wall);

    let cap = document.createElement("a-box");
    cap.setAttribute("position", {x:0, y:40.5, z:0});
    cap.setAttribute("width", width + 1);
    cap.setAttribute("height", 1);
    cap.setAttribute("depth", depth + 1);
    cap.setAttribute("color", "lightgray");
    this.obj.append(cap);

    this.obj.setAttribute("position", {x:x, y:0, z:z});
    scene.append(this.obj);
  }
}

class Tower{
  constructor(x,z){
    this.obj = document.createElement("a-entity");

    let body = document.createElement("a-cylinder");
    body.setAttribute("position", {x:0, y:25, z:0});
    body.setAttribute("radius", 4);
    body.setAttribute("height", 50);
    body.setAttribute("color", "darkgray");
    this.obj.append(body);

    let roof = document.createElement("a-cone");
    roof.setAttribute("position", {x:0, y:54, z:0});
    roof.setAttribute("radius-bottom", 5);
    roof.setAttribute("radius-top", 0);
    roof.setAttribute("height", 8);
    roof.setAttribute("color", "dimgray");
    this.obj.append(roof);

    this.obj.setAttribute("position", {x:x, y:0, z:z});
    scene.append(this.obj);
  }
}