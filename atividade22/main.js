let palavra = prompt("Digite uma palavra:").toLowerCase().trim();
let invertida = "";


for (let i = palavra.length - 1; i >= 0; i--) {
    invertida += palavra[i];
}

if (palavra === invertida) {
    console.log(`A palavra "${palavra}" é um palíndromo!`);
} else {
    console.log(`A palavra "${palavra}" NÃO é um palíndromo! (Invertida: ${invertida})`);
}