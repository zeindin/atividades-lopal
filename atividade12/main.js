let urgencia = parseFloat(prompt("Qual o nível de urgência de 1 a 3? "))
let impacto = parseFloat(prompt("Qual o nível de impacto de 1 a 3? "))
let soma = urgencia + impacto
console.log(soma)
if(soma == 6 ){
    console.log("P1 Crítico")
}else if(soma == 5){
    console.log("P2 Alto")
}else if(soma == 3 || soma == 4){
    console.log("P3 Médio")
}else{
    console.log("P4 Baixo")
}