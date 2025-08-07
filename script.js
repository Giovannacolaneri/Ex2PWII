function imparOuPar() {
    let numstr = prompt("Por favor, insira um numero para ser analisado:");
    let num = parseInt(numstr);
    let parOuImpar = document.getElementById("parOuImpar");
   
    if (isNaN(num) || num <=0) {
        parOuImpar.textContent = `O numero digitado não é válido!`;}
    else if (num % 2 ===0){
        parOuImpar.textContent = `O numero digitado é par!`;
    } else {
        parOuImpar.textContent = `O numero digitado é impar!`;
    }
    } window.onload = imparOuPar;