class UFO{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = rnd(1,5) / 100;   

    this.obj = document.createElement("a-entity");

    let body = document.createElement("a-sphere");
    body.setAttribute("radius", 2);
    body.setAttribute("scale", {x:1, y:0.3, z:1});
    body.setAttribute("color", "silver");
    this.obj.append(body);

    let belly = document.createElement("a-cylinder");
    belly.setAttribute("position", {x:0, y:-0.45, z:0});
    belly.setAttribute("radius", 1.1);
    belly.setAttribute("height", 0.2);
    belly.setAttribute("color", "dimgray");
    this.obj.append(belly);

    let dome = document.createElement("a-sphere");
    dome.setAttribute("position", {x:0, y:0.5, z:0});
    dome.setAttribute("radius", 0.9);
    dome.setAttribute("color", "lightblue");
    dome.setAttribute("opacity", 0.4);
    this.obj.append(dome);

    let head = document.createElement("a-sphere");
    head.setAttribute("position", {x:0, y:0.45, z:0});
    head.setAttribute("radius", 0.5);
    head.setAttribute("color", "lightgreen");
    this.obj.append(head);

    for(let i = -1; i <= 1; i += 2){
      let eye = document.createElement("a-sphere");
      eye.setAttribute("position", {x:i*0.2, y:0.55, z:0.42});
      eye.setAttribute("radius", 0.1);
      eye.setAttribute("color", "black");
      this.obj.append(eye);
    }

    for(let i = -1; i <= 1; i += 2){
      let side = document.createElement("a-sphere");
      side.setAttribute("position", {x:i*1.85, y:0, z:0});
      side.setAttribute("radius", 0.15);
      side.setAttribute("color", "red");
      this.obj.append(side);

      let front = document.createElement("a-sphere");
      front.setAttribute("position", {x:0, y:0, z:i*1.85});
      front.setAttribute("radius", 0.15);
      front.setAttribute("color", "yellow");
      this.obj.append(front);
    }

    this.obj.setAttribute("position", {x:x, y:y, z:z});
    scene.append(this.obj);
  }

  invade(){
    if(this.y > 0.6){
      this.y -= this.dy;
      this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z});
    }
  }
}