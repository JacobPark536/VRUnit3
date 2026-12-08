class Rocket{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = rnd(5,15)/100
    this.launched = false;

    this.obj = document.createElement("a-entity");
    this.obj.setAttribute("interact","");

    let body = document.createElement("a-cylinder");
    body.setAttribute("radius", 0.5);
    body.setAttribute("height", 2);
    body.setAttribute("color", "white");
    body.setAttribute("interact","");
    this.obj.append(body);

    let nose = document.createElement("a-cone");
    nose.setAttribute("position", {x:0, y:1.5, z:0});
    nose.setAttribute("radius-bottom", 0.5);
    nose.setAttribute("radius-top", 0);
    nose.setAttribute("height", 1);
    nose.setAttribute("color", "red");
    nose.setAttribute("interact","");
    this.obj.append(nose);

    let win = document.createElement("a-sphere");
    win.setAttribute("position", {x:0, y:0.4, z:0.4});
    win.setAttribute("radius", 0.2);
    win.setAttribute("color", "lightblue");
    win.setAttribute("interact","");
    this.obj.append(win);

    for(let i = -1; i <= 1; i += 2){
      let bottom = document.createElement("a-box");
      bottom.setAttribute("position", {x:i*0.6, y:-0.8, z:0});
      bottom.setAttribute("width", 0.1);
      bottom.setAttribute("height", 0.8);
      bottom.setAttribute("depth", 0.6);
      bottom.setAttribute("color", "red");
      bottom.setAttribute("interact","");
      this.obj.append(bottom);
    }

    let flame = document.createElement("a-cone");
    flame.setAttribute("position", {x:0, y:-1.5, z:0});
    flame.setAttribute("radius-bottom", 0);
    flame.setAttribute("radius-top", 0.4);
    flame.setAttribute("height", 1);
    flame.setAttribute("color", "orange");
    flame.setAttribute("interact","");
    this.obj.append(flame);

    this.obj.setAttribute("position", {x:x, y:y, z:z});
    scene.append(this.obj);

    this.obj.addEventListener("mouseenter",()=>{
      this.launched = true;
    });
  }

  launch(){
    if( this.launched ){
      this.y += this.dy;
      this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z});
    }
  }
}