let estoqueA1 = 3
let estoqueA2 = 2
let estoqueB1 = 2
let estoqueB2 = 1

let faturamento = 0
let vendas = 0
let run = true

while(run){
  
    let produto = prompt("Digite o código do produto (Água = A1 | Refrigerante = A2 | Salgadinho = B1 | Chocolate = B2) ou SAIR:").toUpperCase().trim()

    switch (produto) {
        case "A1":
            alert(`A água custa R$3,50 e tem ${estoqueA1} no estoque`)
            if (estoqueA1 >= 1){
                let quantidade = Number(prompt(`Digite quantos em estoque você quer, tem ${estoqueA1}:`))
                let total = 3.50 * quantidade
                if (quantidade > estoqueA1 || quantidade <= 0){
                    alert("Quantidade inválida ou sem estoque suficiente!")
                    break;
                }
                let compra = Number(prompt(`Digite quanto você tem para pagar, você tem R$${total.toFixed(2)} no total para pagar:`))
                let troco = total - compra
                while (troco > 0) {
                    let resto = Number(prompt(`Restou R$${troco.toFixed(2)}, pague o resto:`))
                    troco -= resto 
                }
                alert(`Compra concluída! Seu troco é R$${Math.abs(troco).toFixed(2)}`)
                estoqueA1 -= quantidade
                faturamento += total
                vendas++
            } else {
                alert("Produto esgotado!")
            }
            break;

        case "A2":
            alert(`O refri custa R$6,00 e tem ${estoqueA2} no estoque`)
            if (estoqueA2 >= 1){
                let quantidade = Number(prompt(`Digite quantos em estoque você quer, tem ${estoqueA2}:`))
                let total = 6.00 * quantidade
                if (quantidade > estoqueA2 || quantidade <= 0){
                    alert("Quantidade inválida ou sem estoque suficiente!")
                    break;
                }
                let compra = Number(prompt(`Digite quanto você tem para pagar, você tem R$${total.toFixed(2)} no total para pagar:`))
                let troco = total - compra
                while (troco > 0) {
                    let resto = Number(prompt(`Restou R$${troco.toFixed(2)}, pague o resto:`))
                    troco -= resto 
                }
                alert(`Compra concluída! Seu troco é R$${Math.abs(troco).toFixed(2)}`)
                estoqueA2 -= quantidade
                faturamento += total
                vendas++
            } else {
                alert("Produto esgotado!")
            }
            break;

        case "B1":
            alert(`O salgadinho custa R$7,50 e tem ${estoqueB1} no estoque`)
            if (estoqueB1 >= 1){
                let quantidade = Number(prompt(`Digite quantos em estoque você quer, tem ${estoqueB1}:`))
                let total = 7.50 * quantidade
                if (quantidade > estoqueB1 || quantidade <= 0){
                    alert("Quantidade inválida ou sem estoque suficiente!")
                    break;
                }
                let compra = Number(prompt(`Digite quanto você tem para pagar, você tem R$${total.toFixed(2)} no total para pagar:`))
                let troco = total - compra
                while (troco > 0) {
                    let resto = Number(prompt(`Restou R$${troco.toFixed(2)}, pague o resto:`))
                    troco -= resto 
                }
                alert(`Compra concluída! Seu troco é R$${Math.abs(troco).toFixed(2)}`)
                estoqueB1 -= quantidade
                faturamento += total
                vendas++
            } else {
                alert("Produto esgotado!")
            }
            break;

        case "B2":
            alert(`O chocolate custa R$5,00 e tem ${estoqueB2} no estoque`)
            if (estoqueB2 >= 1){
                let quantidade = Number(prompt(`Digite quantos em estoque você quer, tem ${estoqueB2}:`))
                let total = 5.00 * quantidade
                if (quantidade > estoqueB2 || quantidade <= 0){
                    alert("Quantidade inválida ou sem estoque suficiente!")
                    break;
                }
                let compra = Number(prompt(`Digite quanto você tem para pagar, você tem R$${total.toFixed(2)} no total para pagar:`))
                let troco = total - compra
                while (troco > 0) {
                    let resto = Number(prompt(`Restou R$${troco.toFixed(2)}, pague o resto:`))
                    troco -= resto 
                }
                alert(`Compra concluída! Seu troco é R$${Math.abs(troco).toFixed(2)}`)
                estoqueB2 -= quantidade
                faturamento += total
                vendas++
            } else {
                alert("Produto esgotado!")
            }
            break;

        case "SAIR":
            run = false
            break;

        default:
            alert("Código inválido! Tente novamente.")
            break;
    }
}


alert(`Máquina desligada!\nTotal de vendas: ${vendas}\nFaturamento total: R$${faturamento.toFixed(2)}`)