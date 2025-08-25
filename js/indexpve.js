//Invocaciones
const cuadroTic=document.querySelectorAll(".cuadricula")
const btnReiniciar=document.getElementById("reiniciar")
const espacioResultado=document.getElementById("resultado")
//Turno 1 y  terminar la partida
let turnoUno = true;
let gameOver = false;
//Combinaciones ganadoras
const winConditions=[
    //horizontales
    [0,1,2],
    [3,4,5],
    [6,7,8],
    //verticales
    [0,3,6],
    [1,4,7],
    [2,5,8],
    //diagonales
    [0,4,8],
    [2,4,6]
];
//Verificacion de ganador-empate

//Funcion ganador
cuadroTic.forEach(cuadroTic=>{
    cuadroTic.dataset.value="";
});
function checkGanador() {
    for (let index=0;index<winConditions.length;index++){
        const [a ,b, c]=winConditions[index]
        if(
            cuadroTic[a].dataset.value !== "" &&
            cuadroTic[a].dataset.value === cuadroTic[b].dataset.value &&
            cuadroTic[a].dataset.value === cuadroTic[c].dataset.value
            ){
                cuadroTic[a].classList.add("ganador");
                cuadroTic[b].classList.add("ganador");
                cuadroTic[c].classList.add("ganador");
                mostrarGanador(cuadroTic[a].dataset.value);
                return cuadroTic[a].dataset.value;
            }
    }
        const boxTodas=[...cuadroTic].every(cuadro=>cuadro.dataset.value !== "");
        if (boxTodas){
            mostrarEmpate();
            return "empate";
        }
    return null
}
//identificador de quien gano
function mostrarGanador(jugador) {
    espacioResultado.innerText= jugador + " gano" ;
        cuadroTic.forEach(cuadroTic =>{
            cuadroTic.style.pointerEvents="none";
        });
        gameOver=true;
}
//Funcion de empate
function mostrarEmpate(){
    espacioResultado.innerHTML="";
//Imagen
    const empateImg=document.createElement("img");
    empateImg.src="./img/rayquaza.gif";
    empateImg.alt="Empate Rayquaza";
//Texto
    const empateTexto=document.createElement("h3");
    empateTexto.innerText="La partida duro demasiado por lo tanto Rayquaza intervino y declaro un empate";
    espacioResultado.appendChild(empateTexto);
    espacioResultado.appendChild(empateImg);

    cuadroTic.forEach(cuadroTic => {
        cuadroTic.style.pointerEvents="none";
    })
}
//Eventos Click y contra la maquina

//Jugador
cuadroTic.forEach((cuadroTic)=>{
    cuadroTic.addEventListener("click",function() {
        if (turnoUno){
            //Jugador O Visual
            const img= document.createElement("img");
            img.src="./img/kyogre.gif";
            cuadroTic.appendChild(img);
            //Funciones
            cuadroTic.dataset.value="Kyogre";
            turnoUno=false;
            cuadroTic.style.pointerEvents="none";
            checkGanador();
        }
        if(!gameOver){
            setTimeout(movIa,1000);
        }
    });
});
//Ia-Maquina
function movIa(){
    let cuadroDisp =[];
    for(let index=0; index<cuadroTic.length; index++){
        if(cuadroTic[index].dataset.value === ""){
            cuadroDisp.push(index);
        }
    }
    if(!cuadroDisp.length){
        return;
    }
    let aleatorio = Math.floor(Math.random() * cuadroDisp.length);
    let movimiento = cuadroDisp[aleatorio];
    //Visual
    const img=document.createElement("img");
    img.src="./img/groudon.gif";
    cuadroTic[movimiento].appendChild(img);
    cuadroTic[movimiento].dataset.value="Groudon";
    cuadroTic[movimiento].style.pointerEvents="none";
    turnoUno=true;
    checkGanador();
}
//Boton Reiniciar
btnReiniciar.addEventListener("click", function btnReiniciar(){
    for(let index=0; index<cuadroTic.length;index++){
        cuadroTic[index].textContent="";
        cuadroTic[index].style.pointerEvents="auto";
        cuadroTic[index].dataset.value="";
        cuadroTic[index].classList.remove("ganador");
    }
    turnoUno=true;
    gameOver=false;
    document.getElementById("resultado").innerText="";
});