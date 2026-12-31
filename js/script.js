// Dados fictícios (mockados) para o protótipo acadêmico.
const unidades = [
  { id: "recife", nome: "Recife - Matriz", cozinha: "completa" },
  { id: "fortaleza", nome: "Fortaleza - Centro", cozinha: "completa" },
  { id: "salvador", nome: "Salvador - Shopping", cozinha: "reduzida" }
];

const itens = [
  { id: 1, nome: "Cuscuz recheado", descricao: "Cuscuz com queijo coalho e manteiga de garrafa.", preco: 18.9, unidades: ["recife", "fortaleza", "salvador"] },
  { id: 2, nome: "Tapioca de carne seca", descricao: "Tapioca com carne seca desfiada e queijo.", preco: 22.9, unidades: ["recife", "fortaleza"] },
  { id: 3, nome: "Bolo de macaxeira", descricao: "Fatia de bolo de macaxeira com coco.", preco: 9.9, unidades: ["recife", "fortaleza", "salvador"] },
  { id: 4, nome: "Suco de cajá", descricao: "Suco regional gelado, 400 ml.", preco: 8.9, unidades: ["recife", "salvador"] },
  { id: 5, nome: "Canjica junina", descricao: "Item sazonal do período junino.", preco: 11.9, unidades: ["recife"], sazonal: true }
];

const selectUnidade = document.querySelector("#unidade");
const listaItens = document.querySelector("#listaItens");
const avisoUnidade = document.querySelector("#avisoUnidade");

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function carregarUnidades() {
  selectUnidade.innerHTML = unidades
    .map((unidade) => `<option value="${unidade.id}">${unidade.nome}</option>`)
    .join("");
}

function mostrarCardapio() {
  const unidade = unidades.find((item) => item.id === selectUnidade.value);
  avisoUnidade.textContent = `Unidade ${unidade.nome} - cozinha ${unidade.cozinha}. Itens indisponíveis aparecem bloqueados.`;

  listaItens.innerHTML = itens.map((item) => {
    const disponivel = item.unidades.includes(unidade.id);
    return `
      <article class="item">
        <h3>${item.nome}</h3>
        <p>${item.descricao}</p>
        <p class="preco">${formatarPreco(item.preco)}</p>
        ${item.sazonal ? "<p>Item sazonal</p>" : ""}
        ${disponivel
          ? `<button type="button" data-adicionar="${item.id}">Adicionar</button>`
          : `<p class="indisponivel">Indisponível nesta unidade</p><button type="button" disabled>Adicionar</button>`}
      </article>
    `;
  }).join("");
}

selectUnidade.addEventListener("change", mostrarCardapio);

carregarUnidades();
mostrarCardapio();

// TODO com Leandro:
// 1. Carrinho: adicionar, remover, quantidade e total.
// 2. Visitante/login e aviso de pontos.
// 3. LGPD: consentimentos separados.
// 4. Pagamento simulado Pix/cartão.
// 5. Status do pedido e tela do gerente/matriz.
