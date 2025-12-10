"use strict";

const notaP1 = document.getElementById("p1");
const notaP2 = document.getElementById("p2");
const btnCalcular = document.getElementById("btnCalcular");
const saida = document.getElementById("saida");
// saida.textContent = "Oi!";
// document.getElementById("saida").textContent = "Oi!";   

// Funções


/* function calcularMedia() {
    const media = (parseFloat(notaP1.value) + 2 * parseFloat(notaP2.value)) / 3;
    saida.textContent = media.toFixed(2);

    console.log(notaP1.value);
    console.log(notaP2);
    console.log(typeof notaP1);
    console.log(media);
    console.log(typeof media);
} */

function obterNotaP1() {
    return +notaP1.value;
}
function obterNotaP2() {
    return +notaP2.value;
}
function calcularMedia(p1, p2) {
    const media = (p1 + 2 * p2) / 3;
    return media;
}
function obterNota(nota) {
    return +document.getElementById(nota).value;
}
function exibirSaida(mensagem) {
    saida.textContent = mensagem;
}

function validarNota(nota) {
    return nota>=0 && nota<=10;
}
function onClick() {
    const p1 = obterNotaP1();
    const p2 = obterNotaP2();
    //const mediaCalculada = calcularMedia(p1, p2);
    // saida.textContent = mediaCalculada.toFixed(2);
    if (validarNota(p1) && validarNota(p2)) {
        const mediaCalculada = calcularMedia(p1, p2);
        exibirSaida(mediaCalculada.toFixed(2));
    } else {
        exibirSaida("Nota inserida é Invalida.");
    }
}

// Event listeners
btnCalcular.addEventListener("click", onClick);
/*     function() {
        saida.textContent = "Oi!";
    } */
    
/*     btnCalcular.addEventListener("click", exibirSaida); */




