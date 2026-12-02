let n1 = prompt("Digite o status do seu pedido (P = pendente) (A = Aceito) (S = saiu para entrega) (E = Entregue) (C = cancelado):  ")

switch (n1) {
    case "P":
        console.log("Pedido pendente")
        break;
    case "A":
        console.log("Pedido Aceito ")
        break;
    case "S":
        console.log("Pedido saiu para entrega ")
        break;
    case "E":
        console.log("Pedido Entregue ")
        break;
    case "C":
        console.log("Cancelado ")
        break;

}
switch (n1) {
    case "P":
    case "A":
        console.log("Seu pedido pode ser cancelado")
        break;
    case "S":
    case "E":
    case "C":
        console.log("Seu pedido não pode mais ser cancelado")


}