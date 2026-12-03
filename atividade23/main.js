let frase = prompt("Digite uma frase:").toLowerCase();

let vogais = 0;
let consoantes = 0;
let espacos = 0;
let numeros = 0;

for (let i = 0; i < frase.length; i++) {
    let letra = frase[i];


    if (letra === " ") {
        espacos++;
    } 

    else if (letra >= "0" && letra <= "9") {
        numeros++;
    } 

    else if (letra >= "a" && letra <= "z") {
        switch (letra) {
            case "a":
            case "e":
            case "i":
            case "o":
            case "u":
                vogais++;
                break;
            default:
                consoantes++;
                break;
        }
    }
}

console.log(`Vogais: ${vogais}`);
console.log(`Consoantes: ${consoantes}`);
console.log(`Espaços: ${espacos}`);
console.log(`Números: ${numeros}`);