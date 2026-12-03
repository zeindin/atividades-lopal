for (let hora = 8; hora <= 12; hora++) {
    
    for (let minuto = 0; minuto < 60; minuto += 15) {
        

        if (hora === 12 && minuto > 0) {
            break;
        }

        let horaTexto = hora < 10 ? "0" + hora : hora;
        let minutoTexto = minuto < 10 ? "0" + minuto : minuto;

        console.log(`Sao ${horaTexto}:${minutoTexto}`);
    }
}