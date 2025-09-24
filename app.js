// 1) Inicia a declaração de uma variável do tipo array, que armazenará os nomes dos amigos inseridos.
let amigos = [];

// 2) Implementa a função para adicionar amigos.
function adicionarAmigo() {
    let nomeAmigo = document.getElementById('amigo').value.trim(); // Use .trim() para remover espaços em branco no início e fim

    // Valida se o campo está vazio
    if (nomeAmigo == '') {
        alert('Por favor, insira um nome.');
        return;
    }

    // NOVA VALIDAÇÃO: Verifica se o nome já existe na lista
    if (amigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado.');
        return;
    }
    
    // Adiciona o nome à lista e atualiza a interface
    amigos.push(nomeAmigo);
    document.getElementById('amigo').value = '';
    atualizarLista();
}

// 3) Implementa a função para atualizar a lista de amigos na tela.
function atualizarLista() {
    // Obtém o elemento da lista
    let lista = document.getElementById('listaAmigos');
    
    // Limpa a lista existente para evitar duplicados
    lista.innerHTML = '';
    
    // Percorre o array 'amigos' e adiciona cada nome como um <li>
    for (let i = 0; i < amigos.length; i++) {
        lista.innerHTML += '<li>' + amigos[i] + '</li>';
    }
}

// 4) Implementa a função para sortear os amigos.
function sortearAmigo() {
    // Valida se há amigos disponíveis
    if (amigos.length == 0) {
        alert('Adicione pelo menos um amigo antes de sortear.');
        return;
    }

    // Gera um índice aleatório
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    // Obtém o nome sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // Mostra o resultado na tela
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>O amigo sorteado é: ${amigoSorteado}</li>`;
}

// A função 'sortearAmigo()' do seu HTML não está no código que você me passou,
// mas para que o código funcione, você pode adicioná-la ao botão de sortear.

// Exemplo:
// <button class="button-draw" onclick="sortearAmigo()">Sortear amigo</button>