let n1 = parseFloat(prompt("Digite o valor da primeira nota: "))
let n2 = parseFloat(prompt("Digite o valor da segunda nota: "))
let conta = (n1+n2)/2
let frequencia = parseFloat(prompt(("Digite sua frequência em porcentagem: ")))

if (frequencia < 75){
    console.log("Reprovado por ter menos de 75% de frequência!!")
}if (frequencia > 90){
    console.log(`Parabéns você teve ${frequencia}% de frequência. Como bônus vai ser adicionado 0,5 a mais na sua nota, resultando em ${Math.floor(conta+0.5)}`)
    console.log(`Você foi aprovado com ${conta} de nota, parabéns!!`)
} if(conta< 6){
    console.log(`Você foi reprovado com ${conta} de nota`)
}else{
    console.log(`Você foi aprovado!!`)
}