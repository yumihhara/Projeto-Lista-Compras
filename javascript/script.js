// Armazena a quantidade de produtos diferentes cadastrados
let totalProdutos = 0;

// Função responsável por adicionar produtos na lista
function adicionarProduto() {

    // Captura os elementos da página
    const campo = document.getElementById('produto');
    const nomeProduto = campo.value.trim();
    const mensagem = document.getElementById('mensagem');

    // Valida se o campo está vazio
    if (nomeProduto === '') {

        mensagem.innerHTML = 'Digite um produto!';
        mensagem.style.color = 'red';

        return;
    }

    // Obtém a lista de produtos e todos os itens cadastrados
    const lista = document.getElementById('listaProdutos');
    const itens = lista.getElementsByTagName('li');

    // Verifica se o produto já existe na lista
    for (let item of itens) {

        const span = item.querySelector('span');

        // Recupera o nome original do produto
        let texto = span.dataset.nome || span.textContent;

        // Se encontrar o mesmo produto
        if (texto === nomeProduto) {

            // Recupera a quantidade atual
            let quantidade = parseInt(
                span.dataset.qtd || 1
            );

            // Incrementa a quantidade
            quantidade++;

            // Atualiza os atributos
            span.dataset.qtd = quantidade;
            span.dataset.nome = nomeProduto;

            // Atualiza o texto exibido
            span.textContent =
                `${nomeProduto} (${quantidade})`;

            // Exibe mensagem de sucesso
            mensagem.innerHTML =
                'Quantidade atualizada!';

            mensagem.style.color = 'green';

            // Limpa o campo
            campo.value = '';

            return;
        }
    }

    // Cria um novo item da lista
    const li = document.createElement('li');

    li.innerHTML = `
        <span data-nome="${nomeProduto}" data-qtd="1">
            ${nomeProduto}
        </span>

        <div class="acoes">

            <button
                class="comprar"
                onclick="marcarComprado(this)">
                ✔
            </button>

            <button
                class="remover"
                onclick="removerProduto(this)">
                ✖
            </button>

        </div>
    `;

    // Adiciona o item na lista
    lista.appendChild(li);

    // Incrementa o contador de produtos
    totalProdutos++;

    atualizarContador();

    // Exibe mensagem de sucesso
    mensagem.innerHTML =
        'Produto adicionado com sucesso!';

    mensagem.style.color = 'green';

    // Limpa o campo de texto
    campo.value = '';
}

// Marca ou desmarca um produto como comprado
function marcarComprado(botao) {

    const item =
        botao.parentElement.parentElement;

    item.classList.toggle('comprado');
}

// Remove um produto da lista
function removerProduto(botao) {

    const item =
        botao.parentElement.parentElement;

    item.remove();

    // Atualiza o contador após remover
    totalProdutos--;

    atualizarContador();
}

// Atualiza o contador exibido na página
function atualizarContador() {

    document.getElementById('contador').innerHTML =
        totalProdutos;
}