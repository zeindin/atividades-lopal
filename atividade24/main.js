let deposito = Number(prompt("Digite o valor do depósito mensal:"));
let meses = Number(prompt("Digite a quantidade de meses:"));

let saldo = 0;
let totalDepositado = 0;

for (let mes = 1; mes <= meses; mes++) {
   
    saldo += deposito;
    totalDepositado += deposito;

   
    let rendimentoMes = saldo * 0.005;
    saldo += rendimentoMes;

    console.log(`Mês ${mes}: Saldo = R$${saldo.toFixed(2)}`);
}


let totalRendido = saldo - totalDepositado;

console.log(`Total rendido no final: R$${totalRendido.toFixed(2)}`);