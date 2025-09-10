/* let titulo = document.querySelector("h1");
let indicaciones = document.querySelector("p");
titulo.innerHTML ="Bienvenidos al Juego del Amigo Secreto :D"; 
indicaciones.innerHTML = "Danos un número del 1 - 10 :)"; 
*/
let listaNumerosSorteados = [];
let numeroMaximo = 3;
// debo hacer que el codigo evalue si el numero aleatorio generado ya fue generado
function NumeroAleatorio() {
  let numeroGenerado = Math.floor(Math.random() * numeroMaximo + 1);
  //si ya sorteamos todos los numeros
  if (listaNumerosSorteados.length === numeroMaximo) {
    CambiandoElElemento(
      "#mensajePrincipal",
      `Ya se sortearon todos los números del 1 - ${numeroMaximo}`
    );
  } else {
    //si el numero aleatorio generado esta en la lista ListaNumerosSortrados podemos jugar
    if (listaNumerosSorteados.includes(numeroGenerado)) {
      //recursividad
      return NumeroAleatorio();
    } else {
      listaNumerosSorteados.push(numeroGenerado);
      return numeroGenerado;
    }
  }
}

let contadorDeIntentos = 1;
let numerosIntentados = [];
let NumeroSecreto;
mensajesInicialesCondicionesIniciales();

function CambiandoElElemento(elemento, texto) {
  let elementoACambiar = document.querySelector(elemento);
  elementoACambiar.innerHTML = texto;
}

function VerificarNumeros() {
  let p = document.getElementById("mensajePrincipal");
  let valordelUsuario = parseInt(
    document.getElementById("NumeroIngresado").value
  );
  numerosIntentados.push(valordelUsuario);
  mostrarNumerosIntentados(numerosIntentados);

  if (valordelUsuario === NumeroSecreto) {
    CambiandoElElemento(
      "#mensajePrincipal",
      `Acertaste el número secreto es: ${NumeroSecreto} y lo hiciste en ${contadorDeIntentos} ${
        contadorDeIntentos === 1 ? "intento" : "intentos"
      } `
    );
    document.getElementById("reiniciar").removeAttribute("disabled");
  } else {
    // no acerto el número
    if (valordelUsuario > NumeroSecreto) {
      CambiandoElElemento(
        "#mensajePrincipal",
        `El número secreto es menor. Llevas ${contadorDeIntentos} ${
          contadorDeIntentos === 1 ? "intento" : "intentos"
        }`
      );
    } else {
      CambiandoElElemento(
        "#mensajePrincipal",
        `El número secreto es Mayor. Llevas ${contadorDeIntentos} ${
          contadorDeIntentos === 1 ? "intento" : "intentos"
        }`
      );
    }
    contadorDeIntentos++;
    limpiarCaja();
  }
}

function limpiarCaja() {
  document.querySelector("#NumeroIngresado").value = "";
}

function mostrarNumerosIntentados(numeros) {
  let listaNumeros = "<ul>";
  for (let i = 0; i < numeros.length; i++) {
    listaNumeros += "<li>" + numeros[i] + "</li>";
  }
  listaNumeros += "</ul>";
  CambiandoElElemento("#listaIntentos", listaNumeros);
}

function mensajesInicialesCondicionesIniciales() {
  mostrarNumerosIntentados([]);
  CambiandoElElemento(
    "h1",
    `${
      listaNumerosSorteados.length === 0
        ? "Bienvenidos al Juego del Amigo Secreto :D!!"
        : `Bienvenidos al Juego del Amigo Secreto :D!! 
        Los números que has adivinado son:  ${listaNumerosSorteados}`
    }`
  );
  CambiandoElElemento(
    "#mensajePrincipal",
    `Danos un número del 1 - ${numeroMaximo}:) !!`
  );
  CambiandoElElemento(
    "#mensajelistaIntentos",
    "Los números que has ingresado son:"
  );
  contadorDeIntentos = 1;
  NumeroSecreto = NumeroAleatorio();
  console.log(NumeroSecreto);
  numerosIntentados = [];
}

function reiniciarJuego() {
  // limpiar la caja
  limpiarCaja();
  //indicar mensaje de inicio de bienvenida, el mensaje que aparece al inicio
  //generar el numero aleatorio
  mensajesInicialesCondicionesIniciales();

  //deshabilitar el boton de nuevo juego
  document.getElementById("reiniciar").setAttribute("disabled", "");

  //iniciar el nuemro de intentos
}
