let n = Number(prompt("Digite a altura da escada:"));

for (let linha = 1; linha <= n; linha++) {
    let textoLinha = "";


    for (let espaco = 1; espaco <= n - linha; espaco++) {
        textoLinha += " ";
    }


    for (let bloco = 1; bloco <= linha; bloco++) {
        textoLinha += "#";
    }

    console.log(textoLinha);
}