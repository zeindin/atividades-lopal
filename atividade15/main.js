let final = Number(prompt("Digite o final da sua placa: "));
let dia = prompt("Digite o dia da semana: ").toLowerCase().trim();
let hora = Number(prompt("Digite a hora (0 a 23): "));

let horarioRestrito = (hora >= 7 && hora < 10) || (hora >= 17 && hora < 20);
let diaRestrito = false;

switch (final) {
    case 1:
    case 2:
        if (dia === "segunda" || dia === "segunda-feira") diaRestrito = true;
        break;
    case 3:
    case 4:
        if (dia === "terça" || dia === "terca" || dia === "terça-feira" || dia === "terca-feira") diaRestrito = true;
        break;
    case 5:
    case 6:
        if (dia === "quarta" || dia === "quarta-feira") diaRestrito = true;
        break;
    case 7:
    case 8:
        if (dia === "quinta" || dia === "quinta-feira") diaRestrito = true;
        break;
    case 9:
    case 0:
        if (dia === "sexta" || dia === "sexta-feira") diaRestrito = true;
        break;
    default:
        console.log("Final de placa inválido.");
}


if (horarioRestrito && diaRestrito) {
    console.log("Circulação PROIBIDA (Horário e dia de rodízio).");
} else {
    console.log("Circulação PERMITIDA.");
}