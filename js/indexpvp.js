//Invocaciones
const cuadroTic=document.querySelectorAll(".cuadricula")
const btnReiniciar=document.getElementById("reiniciar")
const espacioResultado=document.getElementById("resultado");
//Esto sirve para identificar el primer turno(NO TOCAR me revienta toda la vara si lo muevo)
let turnoUno = true;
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
    return null;
}
//identificador de quien gano
function mostrarGanador(jugador) {
    espacioResultado.innerText= jugador + " gano" ;
        cuadroTic.forEach(cuadroTic =>{
            cuadroTic.style.pointerEvents="none";
        });
}
//Funcion de empate
function mostrarEmpate(){
    espacioResultado.innerHTML="";
//Imagen-Texto
    const empateImg=document.createElement("img");
    empateImg.src="./img/rayquaza.gif";
    empateImg.alt="Empate Rayquaza";
    const empateTexto=document.createElement("h3");
    empateTexto.innerText="La partida duro demasiado por lo tanto Rayquaza intervino y declara un empate";
    espacioResultado.appendChild(empateTexto);
    espacioResultado.appendChild(empateImg);
    cuadroTic.forEach(cuadroTic => {
        cuadroTic.style.pointerEvents="none";
    })
}
//Eventos Click

//Jugadores
cuadroTic.forEach((cuadroTic)=>{
    cuadroTic.addEventListener("click",function() {
        if (turnoUno){
            //Jugador X Visual
            const img= document.createElement("img");
            img.src="./img/kyogre.gif";
            cuadroTic.appendChild(img);
            //Funciones
            cuadroTic.dataset.value="Kyogre";
            turnoUno=false;
            cuadroTic.style.pointerEvents="none";
            checkGanador();
        }
        else{
            //Jugador O Visual
            const img= document.createElement("img");
            img.src="./img/groudon.gif";
            cuadroTic.appendChild(img);
            //Funciones
            cuadroTic.dataset.value="Groudon";
            turnoUno=true;
            cuadroTic.style.pointerEvents="none";
            checkGanador();
        }
    });
});
//Boton Reiniciar
btnReiniciar.addEventListener("click", function btnReiniciar(){
    for(let index=0; index<cuadroTic.length;index++){
        cuadroTic[index].textContent="";
        cuadroTic[index].style.pointerEvents="auto";
        cuadroTic[index].dataset.value="";
        cuadroTic[index].classList.remove("ganador")
    }
    turnoUno=true;
    document.getElementById("resultado").innerText="";
});