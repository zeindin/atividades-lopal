let num = prompt("Digite um número:")
if (num > 0){
    console.log(`O dobro do seu número é: ${num*2}`)
}else if (num === null){ //aconteceu nada usando o "==" e "===" com o null, continou a mesma coisa
    console.log("Operação cancelada")
}else if (num === ""){
    console.log("Nada foi digitado")
}else {
    console.log("Não é um número")
}`)
