let carrinho = [];


function adicionar(nome, preco, imagem) {

    let produto = {
        nome: nome,
        preco: preco,
        imagem: imagem
    };

    carrinho.push(produto);

    atualizarCarrinho();
}


function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}


function atualizarCarrinho() {

    let lista = document.getElementById("lista-carrinho");
    lista.innerHTML = "";


    carrinho.forEach((item, index) => {

        let div = document.createElement("div");

        div.innerHTML = `
            <img src="${item.imagem}" width="50">
            <p>${item.nome}</p>
            <p>R$ ${item.preco}</p>
            <button onclick="remover(${index})">Remover</button>
        `;

        lista.appendChild(div);
    });

  
    calcularTotal();
}


function calcularTotal() {

    let total = carrinho.reduce((soma, item) => {
        return soma + item.preco;
    }, 0);

    document.getElementById("total").innerText = total.toFixed(2);
}