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
const botaoCarrinho = document.querySelector("#botaoCarrinho");
const listaCarrinho = document.querySelector("#listaCarrinho");
const mensagemCarrinho = document.querySelector("#mensagemCarrinho");
const subtotalElemento = document.querySelector("#subtotal");
const descontoElemento = document.querySelector("#desconto");
const totalElemento = document.querySelector("#total");
const botaoContinuar = document.querySelector("#botaoContinuar");
const formularioConta = document.querySelector("#formularioConta");
const nomeCliente = document.querySelector("#nomeCliente");
const emailCliente = document.querySelector("#emailCliente");
const senhaCliente = document.querySelector("#senhaCliente");
const botaoEntrar = document.querySelector("#botaoEntrar");
const mensagemLogin = document.querySelector("#mensagemLogin");
const consentimentoFidelidade = document.querySelector("#consentimentoFidelidade");
const consentimentoCampanhas = document.querySelector("#consentimentoCampanhas");
const avisoPontos = document.querySelector("#avisoPontos");
const resumoIdentificacao = document.querySelector("#resumoIdentificacao");
const botaoPagamento = document.querySelector("#botaoPagamento");
const opcoesTipoCliente = document.querySelectorAll('input[name="tipoCliente"]');

// Carrinho guarda só id e quantidade. Nome e preço vêm da lista de itens.
let carrinho = [];
let clienteLogado = null;
const saldoPontosTeste = 120;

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

function adicionarAoCarrinho(id) {
  const item = itens.find((produto) => produto.id === id);
  const unidadeAtual = selectUnidade.value;

  if (!item || !item.unidades.includes(unidadeAtual)) {
    mensagemCarrinho.textContent = "Este item não está disponível na unidade escolhida.";
    return;
  }

  const linha = carrinho.find((produto) => produto.id === id);
  if (linha) {
    linha.quantidade += 1;
  } else {
    carrinho.push({ id, quantidade: 1 });
  }

  mensagemCarrinho.textContent = `${item.nome} foi adicionado ao carrinho.`;
  mostrarCarrinho();
}

function alterarQuantidade(id, mudanca) {
  const linha = carrinho.find((produto) => produto.id === id);
  if (!linha) return;

  linha.quantidade += mudanca;
  if (linha.quantidade <= 0) {
    carrinho = carrinho.filter((produto) => produto.id !== id);
  }

  mostrarCarrinho();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter((produto) => produto.id !== id);
  mostrarCarrinho();
}

function calcularSubtotal() {
  return carrinho.reduce((soma, linha) => {
    const item = itens.find((produto) => produto.id === linha.id);
    return soma + item.preco * linha.quantidade;
  }, 0);
}

function mostrarCarrinho() {
  const quantidadeTotal = carrinho.reduce((soma, linha) => soma + linha.quantidade, 0);
  const subtotal = calcularSubtotal();
  const desconto = 0;
  const total = subtotal - desconto;

  botaoCarrinho.textContent = `Carrinho (${quantidadeTotal})`;
  subtotalElemento.textContent = formatarPreco(subtotal);
  descontoElemento.textContent = formatarPreco(desconto);
  totalElemento.textContent = formatarPreco(total);
  botaoContinuar.disabled = carrinho.length === 0;

  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = "";
    if (!mensagemCarrinho.textContent.includes("indisponível")) {
      mensagemCarrinho.textContent = "Seu carrinho está vazio.";
    }
    atualizarIdentificacao();
    return;
  }

  listaCarrinho.innerHTML = carrinho.map((linha) => {
    const item = itens.find((produto) => produto.id === linha.id);
    return `
      <article class="linha-carrinho">
        <div>
          <h3>${item.nome}</h3>
          <p>${formatarPreco(item.preco)} cada - subtotal ${formatarPreco(item.preco * linha.quantidade)}</p>
        </div>
        <div class="controles-quantidade">
          <button type="button" data-diminuir="${item.id}" aria-label="Diminuir quantidade de ${item.nome}">-</button>
          <strong>${linha.quantidade}</strong>
          <button type="button" data-aumentar="${item.id}" aria-label="Aumentar quantidade de ${item.nome}">+</button>
          <button type="button" class="botao-remover" data-remover="${item.id}">Remover</button>
        </div>
      </article>
    `;
  }).join("");

  atualizarIdentificacao();
}

function tipoClienteEscolhido() {
  const opcao = [...opcoesTipoCliente].find((item) => item.checked);
  return opcao ? opcao.value : "visitante";
}

function atualizarIdentificacao() {
  const tipo = tipoClienteEscolhido();
  const pontosDoPedido = Math.floor(calcularSubtotal());
  formularioConta.hidden = tipo !== "conta";

  if (tipo === "visitante") {
    resumoIdentificacao.textContent = "Você está pedindo como visitante.";
    avisoPontos.textContent = "Aviso: pedido como visitante não acumula pontos de fidelidade e não fica no histórico.";
    botaoPagamento.disabled = carrinho.length === 0;
    return;
  }

  if (!clienteLogado) {
    resumoIdentificacao.textContent = "Entre ou crie uma conta de teste para acumular pontos.";
    avisoPontos.textContent = `Com conta e consentimento de fidelidade, este pedido renderia ${pontosDoPedido} pontos após o pagamento aprovado.`;
    botaoPagamento.disabled = true;
    return;
  }

  resumoIdentificacao.textContent = `Olá, ${clienteLogado.nome}. Saldo de teste: ${saldoPontosTeste} pontos.`;
  avisoPontos.textContent = consentimentoFidelidade.checked
    ? `Você vai acumular ${pontosDoPedido} pontos neste pedido após o pagamento aprovado.`
    : "Você está logado, mas não autorizou a fidelidade. Sem esse consentimento, este pedido não acumula pontos.";
  botaoPagamento.disabled = carrinho.length === 0;
}

function entrarOuCriarConta() {
  const nome = nomeCliente.value.trim();
  const email = emailCliente.value.trim();
  const senha = senhaCliente.value;

  if (!nome || !email.includes("@") || senha.length < 4) {
    mensagemLogin.textContent = "Preencha nome, e-mail válido e uma senha de teste com pelo menos 4 caracteres.";
    clienteLogado = null;
    atualizarIdentificacao();
    return;
  }

  clienteLogado = { nome, email };
  senhaCliente.value = "";
  mensagemLogin.textContent = "Conta de teste ativada nesta tela. Nenhum dado foi enviado ou guardado.";
  atualizarIdentificacao();
}

function limparItensIndisponiveis() {
  const unidadeAtual = selectUnidade.value;
  const antes = carrinho.length;
  carrinho = carrinho.filter((linha) => {
    const item = itens.find((produto) => produto.id === linha.id);
    return item.unidades.includes(unidadeAtual);
  });

  if (carrinho.length < antes) {
    mensagemCarrinho.textContent = "Alguns itens foram removidos porque não estão disponíveis nesta unidade.";
  }
}

listaItens.addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-adicionar]");
  if (botao) adicionarAoCarrinho(Number(botao.dataset.adicionar));
});

listaCarrinho.addEventListener("click", (evento) => {
  const aumentar = evento.target.closest("[data-aumentar]");
  const diminuir = evento.target.closest("[data-diminuir]");
  const remover = evento.target.closest("[data-remover]");

  if (aumentar) alterarQuantidade(Number(aumentar.dataset.aumentar), 1);
  if (diminuir) alterarQuantidade(Number(diminuir.dataset.diminuir), -1);
  if (remover) removerDoCarrinho(Number(remover.dataset.remover));
});

botaoCarrinho.addEventListener("click", () => {
  document.querySelector("#carrinho").scrollIntoView({ behavior: "smooth" });
});

botaoContinuar.addEventListener("click", () => {
  document.querySelector("#identificacao").scrollIntoView({ behavior: "smooth" });
});

opcoesTipoCliente.forEach((opcao) => {
  opcao.addEventListener("change", atualizarIdentificacao);
});

botaoEntrar.addEventListener("click", entrarOuCriarConta);
consentimentoFidelidade.addEventListener("change", atualizarIdentificacao);
consentimentoCampanhas.addEventListener("change", atualizarIdentificacao);

botaoPagamento.addEventListener("click", () => {
  resumoIdentificacao.textContent = "Identificação concluída. Próxima etapa: pagamento simulado por Pix ou cartão.";
});

selectUnidade.addEventListener("change", () => {
  limparItensIndisponiveis();
  mostrarCardapio();
  mostrarCarrinho();
});

carregarUnidades();
mostrarCardapio();
mostrarCarrinho();
atualizarIdentificacao();

// TODO com Leandro:
// 1. Pagamento simulado Pix/cartão.
// 2. Status do pedido e tela do gerente/matriz.
