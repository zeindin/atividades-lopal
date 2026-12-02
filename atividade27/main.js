let gasto = Number(prompt("Digite quantos % sua bateria gasta por hora: "))
let cont = 0 
let sub = 0
let bateria = 100
let economia = false
while(bateria > 0){
    bateria -= gasto
    cont++
    if (bateria <= 15 && bateria > 0 && economia === false){
        console.log(`Após ${cont} horas, o celular entrou em modo economia e o consumo caiu pela metade`)
        gasto = gasto/2
        economia = true
    }

}
console.log(`A bateria do celular acabou após ${cont} horas`)