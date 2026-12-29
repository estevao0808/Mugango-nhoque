let carrinho = [];

function adicionar(nome, preco) {

    let item = carrinho.find(produto => produto.nome === nome);

    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: 1
        });
    }

    atualizarCarrinho();

    alert(nome + " adicionado ao pedido!");
}

function remover(nome) {

    let item = carrinho.find(produto => produto.nome === nome);

    if (item) {
        item.quantidade--;

        if (item.quantidade <= 0) {
            carrinho = carrinho.filter(
                produto => produto.nome !== nome
            );
        }
    }

    atualizarCarrinho();
}

function atualizarCarrinho() {

    let area = document.getElementById("carrinho");
    let totalArea = document.getElementById("total");

    area.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        area.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach(item => {

        let subtotal = item.preco * item.quantidade;

        total += subtotal;

        area.innerHTML += `
            <div class="item-carrinho">
                <div>
                    <strong>${item.nome}</strong><br>
                    ${item.quantidade} unidade(s) -
                    R$ ${subtotal.toFixed(2).replace(".", ",")}
                </div>

                <button onclick="remover('${item.nome}')">
                    Remover
                </button>
            </div>
        `;
    });

    totalArea.innerHTML =
        "Total: R$ " + total.toFixed(2).replace(".", ",");
}

function finalizarPedido() {

    if (carrinho.length === 0) {
        alert("Adicione algum produto primeiro!");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer uma encomenda:\n\n";
    let total = 0;

    carrinho.forEach(item => {
        let subtotal = item.preco * item.quantidade;
        total += subtotal;

        mensagem += `${item.nome}
Quantidade: ${item.quantidade}
Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}

`;
    });

    mensagem += `Total: R$ ${total.toFixed(2).replace(".", ",")}`;

    let telefone = "5535999393677";

    let link = "https://api.whatsapp.com/send?phone="
        + telefone
        + "&text="
        + encodeURIComponent(mensagem);

    window.open(link, "_blank");
}