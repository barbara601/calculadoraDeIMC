function calcularIMC(){
//entrada de dados
let peso = document.getElementById("peso").value;
let altura = document.getElementById("altura").value;
//processamento
let imc = peso / (altura * altura);
//abaixo de 18,5: abaixo do peso
//entre 18,5 e 24,9: normal
//entre 25 e 29,9: sobrepeso
//30 ou mais: obesidade
let classificacao = "";
//função if/else
//if (condição) {bloco de código a ser executado se a condição for verdadeira}
//else if (outra condição) {bloco de código a ser executado se a outra condição for verdadeira}
//else {bloco de código a ser executado se a condição for falsa}
if (imc < 18.5) {
    classificacao = "Abaixo do peso"; 
} else if (imc < 25) {
    classificacao = "Peso normal";
} else if (imc < 30) {
    classificacao = "Sobrepeso";
} else {
    classificacao = "Obesidade";
}
//saída
document.getElementById("valorIMC").textContent = "IMC: " + Number(imc);
document.getElementById("classificacao").textContent = "Classificação: " + classificacao;
}
