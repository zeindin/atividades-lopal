let cod = Number(prompt(`Digite o código: `))
switch (cod) {
    case 200:
        console.log("200 - OK (Sucesso)");
        break;
    case 201:
        console.log("201 - Created (Criado)");
        break;
    case 301:
        console.log("301 - Moved Permanently (Movido permanentemente)");
        break;
    case 400:
        console.log("400 - Bad Request (Requisição inválida)");
        break;
    case 401:
        console.log("401 - Unauthorized (Não autorizado)");
        break;
    case 403:
        console.log("403 - Forbidden (Proibido)");
        break;
    case 404:
        console.log("404 - Not Found (Não encontrado)");
        break;
    case 500:
        console.log("500 - Internal Server Error (Erro interno do servidor)");
        break;
    default:
        if (cod >= 200 && cod <= 299){
            console.log("2xx código de sucesso")
        }else if (cod >= 400 && cod <= 499){
            console.log("4xx código de erro do cliente")
        } else if(cod >= 500 && cod <= 599){
            console.log("5xx código de erro de servidor")
        }
}