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

function sortearAmigo() {
    
}