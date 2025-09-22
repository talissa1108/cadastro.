//  Função que envia os dados para o servidor JSON
//  POST - CREATE 
function enviarDados() {
    // Obter os valores do input
    var nome = document.getElementById('nome').value
    var senha = document.getElementById('senha').value

    // Enviar os dados para o servidor utilizando o FETCH 
    fetch('http://localhost:3000/pessoas', {
        method: 'POST',
        headers:{
            'content-Type': 'application/json'//Tipo do conteudo enviado (JSON)
        },
        body: JSON.stringify({nome: nome, senha: senha}) //Dados a serem enviados (JSON)
    }).then(resposta => resposta.json())//Converte a resposta para JSON
}