alert("Pense em um número de 1 a 100");

let min = 1;
let max = 100;
let contador = 0;
let run = true;

while (run) {
   
    let chute = Math.floor((min + max) / 2);
    contador++;

    let resposta = prompt(`O chute é ${chute}. Acertou, é maior ou menor?`).toLowerCase().trim();

    if (resposta === "acertou") {
        alert(`Acertei o número ${chute} em ${contador} tentativa(s)!`);
        run = false;
    } else if (resposta === "maior") {
        
        min = chute + 1;
    } else if (resposta === "menor") {
        
        max = chute - 1;
    } else {
        
        alert("Resposta inválida! Digite 'maior', 'menor' ou 'acertou'.");
        contador--;
    }
}