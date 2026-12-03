let totalVotos = Number(prompt("Digite a quantidade de votos:"));

let candidato1 = 0;
let candidato2 = 0;
let candidato3 = 0;
let nulos = 0;

for (let i = 1; i <= totalVotos; i++) {
    let voto = Number(prompt(`Voto ${i} de ${totalVotos} (1, 2, 3 para candidatos | 0 para nulo):`));

    switch (voto) {
        case 1:
            candidato1++;
            break;
        case 2:
            candidato2++;
            break;
        case 3:
            candidato3++;
            break;
        case 0:
            nulos++;
            break;
        default:
            alert("Voto inválido! Contado como nulo.");
            nulos++;
            break;
    }
}

console.log(`Candidato 1: ${candidato1} votos`);
console.log(`Candidato 2: ${candidato2} votos`);
console.log(`Candidato 3: ${candidato3} votos`);
console.log(`Votos nulos: ${nulos} votos`);


if (candidato1 > candidato2 && candidato1 > candidato3) {
    console.log("Vencedor: Candidato 1!");
} else if (candidato2 > candidato1 && candidato2 > candidato3) {
    console.log("Vencedor: Candidato 2!");
} else if (candidato3 > candidato1 && candidato3 > candidato2) {
    console.log("Vencedor: Candidato 3!");
} else {
    console.log("Houve empate na eleição!");
}