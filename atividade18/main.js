let valor = parseFloat(prompt("Digite o valor em reais: "))
let moeda = prompt("Digite qual é o código da moeda (USD, EUR, ARS, JPY): ").toUpperCase().trim()
let dolar = ((valor - (valor*0.02)) / 5.57)
let euro = ((valor - (valor*0.02)) / 6.06)
let argen = ((valor - (valor*0.02)) / 0.0035)
let japan = ((valor - (valor*0.02)) / 0.035)
switch (moeda) {
    case "USD":
        console.log(`O valor em USD que você vai receber após a taxa de 2% e a conversão é ${(dolar).toFixed(2)}`)
        break;
    case "EUR":
        console.log(`O valor em EUR que você vai receber após a taxa de 2% e a conversão é ${euro.toFixed(2)}`)
        break;
    case "ARS":
        console.log(`O valor em ARS que você vai receber após a taxa de 2% e a conversão é ${argen.toFixed(2)}`)
        break;
    case "JPY":
        console.log(`O valor em JPY que você vai receber após a taxa de 2% e a conversão é ${japan.toFixed(2)}`)
        break;

    default:
        break;
}