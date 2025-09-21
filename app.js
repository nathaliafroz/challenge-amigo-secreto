let amigos = [];

function adicionarAmigo(){
    let input = document.getElementById('amigo');
    let nome = input.value.trim();

    if (nome === ''){
        alert('Por favor, insira um nome.');
        return;
    }

    amigos.push(nome);
    input.value='';
    
    atualizarLista();

    
}

function atualizarLista() {
     let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';

    for (let i = 0; i < amigos.length; i++){
        let itemLista = document.createElement('li');

        itemLista.textContent=amigos[i];

        listaAmigos.appendChild(itemLista);
    }

    
}

// Esta função sorteia um amigo secreto
function sortearAmigo() {
    if(amigos.length === 0){
        alert('Por favor, adicione pelo menos um amigo antes de sortear.');
        return;
    }

    let numeroSorteado =  parseInt(Math.random() * amigos.length);
    let amigoSorteado = amigos[numeroSorteado];

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '<li>O amigo secreto é: <strong>' + amigoSorteado + '</strong>!</li>';
}

// Ação de clicar na tecla  Enter para adicionar nome
let campoTexto = document.getElementById('amigo');
campoTexto.addEventListener('keypress', function(event){
    if (event.key=== 'Enter' || event.key === 13){
        adicionarAmigo();
    }

});