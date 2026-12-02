let maiscaro = 0
let quantidade = 0
let total = 0
while (true) {
    let entrada = prompt("Digite o preço (se quiser finalizar o programa, digite 'fim'): ").toLowerCase().trim() 
    if (entrada == "fim"){
        console.log("Você finalizou o programa!!")
        break;
    }

    let preco = Number(entrada)

    if(preco > 0 && preco != isNaN){
        total = total + preco
        quantidade++
    }else{
        console.log("Digite um número valido, ou termine com 'Fim' ")
    }
    if(preco > maiscaro){
        maiscaro =+ preco
    }

    if(total > 300){
        total = total + (total*0.1)
    }
}
console.log(`A quantidade de itens foi: ${quantidade}`)
console.log(`O item mais caro foi: ${maiscaro}`)
console.log(`O preço total foi: ${total.toFixed(2)}`)