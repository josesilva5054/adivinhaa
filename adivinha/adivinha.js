let secretNumber = 10;
let chute = parseInt(prompt("chute um número de 1 à 20: "))

if (chute == secretNumber) {
    document.writeln(`<h1>você acertou! O número secreto é ${secretNumber}</h1>`)
} else if (chute > secretNumber) {
    document.writeln(`<h1>o numero secreto é menor</h1>`)
} else {
    document.writeln(`<h1>o número secreto é maior</h1>`)
}

function soma (a,b){
    return a + b;
}
let resultado = soma(5,8)
console.log(soma)