const controles = document.getElementById("controles");
const grafica = document.getElementById("grafica");

// ----- MENU -----
function menu(fig){
    controles.innerHTML="";
    if(fig=="cilindro") formCilindro();
    if(fig=="elipsoide") formElipsoide();
    if(fig=="cono") formCono();
    if(fig=="paraboloide") formParaboloide();
    if(fig=="torus") formTorus();
}


// ----- FORMULARIOS -----
function formCilindro(){
controles.innerHTML=`
<div class="form">
<h3>Cilindro</h3>
Radio: <input id="r" type="number" value="1">
Altura: <input id="h" type="number" value="3">
<br><button onclick="calcCilindro()">Calcular</button>
<p>V = π r² h</p>
<div class="resultado" id="res"></div>
</div>`;
}

function formElipsoide(){
controles.innerHTML=`
<div class="form">
<h3>Elipsoide</h3>
a:<input id="a" value="2">
b:<input id="b" value="1">
c:<input id="c" value="3">
<br><button onclick="calcElipsoide()">Calcular</button>
<p>V = (4/3) π a b c</p>
<div class="resultado" id="res"></div>
</div>`;
}

function formCono(){
controles.innerHTML=`
<div class="form">
<h3>Cono elíptico</h3>
a:<input id="a" value="2">
b:<input id="b" value="1">
h:<input id="h" value="3">
<br><button onclick="calcCono()">Calcular</button>
<p>V = (1/3) π a b h</p>
<div class="resultado" id="res"></div>
</div>`;
}


function formParaboloide(){
    controles.innerHTML=`
    <div class="form">
    <h3>Paraboloide elíptico</h3>
    a:<input id="a" value="2">
    b:<input id="b" value="1">
    Altura h:<input id="h" value="3">
    
    <br><button onclick="calcParaboloide()">Calcular</button>
    
    <p>V = ½ π a b h²</p>
    
    <div class="resultado" id="res"></div>
    </div>`;
    }
    

function formTorus(){
controles.innerHTML=`
<div class="form">
<h3>Torus (Dona)</h3>
Radio mayor R:<input id="R" value="3">
Radio menor r:<input id="r" value="1">
<br><button onclick="calcTorus()">Calcular</button>
<p>V = 2π² R r²</p>
<div class="resultado" id="res"></div>
</div>`;
}

// ----- CALCULOS -----

function calcCilindro(){
    let r=+document.getElementById("r").value;
    let h=+document.getElementById("h").value;

    let V=Math.PI*r*r*h;
    res.innerHTML="Volumen = "+V.toFixed(2);

    let t=arcc(), z=lin(h);
    let X=[],Y=[],Z=[];

    z.forEach(zz=>{
        let fx=[],fy=[],fz=[];
        t.forEach(a=>{
            fx.push(r*Math.cos(a));
            fy.push(r*Math.sin(a));
            fz.push(zz);
        });
        X.push(fx); Y.push(fy); Z.push(fz);
    });
    dibujar(X,Y,Z,"Cilindro");
}

function calcElipsoide(){

    let a = +document.getElementById("a").value;
    let b = +document.getElementById("b").value;
    let c = +document.getElementById("c").value;

    let V = (4/3)*Math.PI*a*b*c;
    res.innerHTML = "Volumen = " + V.toFixed(2);

    let u = arc(40,Math.PI);
    let v = arc(40,2*Math.PI);

    let X=[],Y=[],Z=[];

    u.forEach(ui=>{
        let fx=[], fy=[], fz=[];
        v.forEach(vi=>{
            fx.push(a*Math.sin(ui)*Math.cos(vi));
            fy.push(b*Math.sin(ui)*Math.sin(vi));
            fz.push(c*Math.cos(ui));
        });
        X.push(fx);
        Y.push(fy);
        Z.push(fz);
    });

    dibujar(X,Y,Z,"Elipsoide");
}

function calcParaboloide(){

    let a = +document.getElementById("a").value;
    let b = +document.getElementById("b").value;
    let h = +document.getElementById("h").value;

    let V = 0.5*Math.PI*a*b*h*h;
    res.innerHTML = "Volumen = " + V.toFixed(2);

    let ang = arc(40,2*Math.PI);
    let r = arc(30, Math.sqrt(h));

    let X=[],Y=[],Z=[];

    r.forEach(ru=>{
        let fx=[], fy=[], fz=[];
        ang.forEach(t=>{
            let x = a*ru*Math.cos(t);
            let y = b*ru*Math.sin(t);
            let z = ru*ru;

            fx.push(x);
            fy.push(y);
            fz.push(z);
        });

        X.push(fx);
        Y.push(fy);
        Z.push(fz);
    });

    dibujar(X,Y,Z,"Paraboloide Elíptico");
}


function calcCono(){
    let a=+document.getElementById("a").value;
    let b=+document.getElementById("b").value;
    let h=+document.getElementById("h").value;

    let V=(1/3)*Math.PI*a*b*h;
    res.innerHTML="Volumen = "+V.toFixed(2);

    let t=arcc(), z=lin(h);
    let X=[],Y=[],Z=[];

    z.forEach(zz=>{
        let k=zz/h;
        let fx=[],fy=[],fz=[];
        t.forEach(a2=>{
            fx.push(a*k*Math.cos(a2));
            fy.push(b*k*Math.sin(a2));
            fz.push(zz);
        });
        X.push(fx); Y.push(fy); Z.push(fz);
    });
    dibujar(X,Y,Z,"Cono Elíptico");
}


function calcTorus(){

    let R=+document.getElementById("R").value;
    let r=+document.getElementById("r").value;

    let V=2*Math.PI*Math.PI*R*r*r;
    res.innerHTML="Volumen = "+V.toFixed(2);

    let u=arc(40,2*Math.PI);
    let v=arc(40,2*Math.PI);

    let X=[],Y=[],Z=[];

    u.forEach(ui=>{
        let fx=[],fy=[],fz=[];
        v.forEach(vi=>{
            fx.push((R+r*Math.cos(vi))*Math.cos(ui));
            fy.push((R+r*Math.cos(vi))*Math.sin(ui));
            fz.push(r*Math.sin(vi));
        });

        X.push(fx);
        Y.push(fy);
        Z.push(fz);
    });

    dibujar(X,Y,Z,"Torus");
}


// ----- HELPERS -----
function arcc(){ return arc(60,2*Math.PI); }

function lin(h){
    return [...Array(30).keys()].map(i=>h*i/29);
}

function arc(n,max){
    return [...Array(n).keys()].map(i=>i*max/(n-1));
}

function dibujar(X,Y,Z,titulo){
Plotly.newPlot("grafica",[{
    type:"surface", x:X, y:Y, z:Z
}],{
    title:titulo,
    margin:{l:0,r:0,b:0,t:40}
});
}
