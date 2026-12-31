// Dados fictícios (mockados) para o protótipo acadêmico.
const unidades = [
  { id: "recife", nome: "Recife - Matriz", cozinha: "completa" },
  { id: "fortaleza", nome: "Fortaleza - Centro", cozinha: "completa" },
  { id: "salvador", nome: "Salvador - Shopping", cozinha: "reduzida" }
];

const itens = [
  { id: 1, nome: "Cuscuz recheado", descricao: "Cuscuz com queijo coalho e manteiga de garrafa.", preco: 18.9, imagem: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Cuscuz_nordestino.jpg/960px-Cuscuz_nordestino.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20250522145429", alt: "Cuscuz nordestino de milho na cuscuzeira", unidades: ["recife", "fortaleza", "salvador"] },
  { id: 2, nome: "Tapioca de carne seca", descricao: "Tapioca com carne seca desfiada e queijo.", preco: 22.9, imagem: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Tapioca_de_trancoso_2.jpg/960px-Tapioca_de_trancoso_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20200228231109", alt: "Tapioca recheada sendo preparada na frigideira", unidades: ["recife", "fortaleza"] },
  { id: 3, nome: "Bolo de macaxeira", descricao: "Fatia de bolo de macaxeira com coco.", preco: 9.9, imagem: "https://amesadeprosa.com.br/wp-content/uploads/2026/11/bolo-de-macaxeira-1000x720.webp", alt: "Pedaços de bolo de macaxeira com coco", unidades: ["recife", "fortaleza", "salvador"] },
  { id: 4, nome: "Suco de cajá", descricao: "Suco regional gelado, 400 ml.", preco: 8.9, imagem: "https://images.pexels.com/photos/12987271/pexels-photo-12987271.jpeg?auto=compress&w=1260&h=750&dpr=1", alt: "Copo de suco amarelo gelado com gelo", unidades: ["recife", "salvador"] },
  { id: 5, nome: "Canjica junina", descricao: "Item sazonal do período junino.", preco: 11.9, imagem: "https://upload.wikimedia.org/wikipedia/commons/4/48/Canjica1.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original", alt: "Canjica junina com canela em travessa de vidro", unidades: ["recife"], sazonal: true }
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
const resumoPagamento = document.querySelector("#resumoPagamento");
const areaPix = document.querySelector("#areaPix");
const areaCartao = document.querySelector("#areaCartao");
const codigoPix = document.querySelector("#codigoPix");
const numeroCartao = document.querySelector("#numeroCartao");
const validadeCartao = document.querySelector("#validadeCartao");
const cvvCartao = document.querySelector("#cvvCartao");
const resultadoSimulado = document.querySelector("#resultadoSimulado");
const mensagemPagamento = document.querySelector("#mensagemPagamento");
const botaoPagar = document.querySelector("#botaoPagar");
const opcoesFormaPagamento = document.querySelectorAll('input[name="formaPagamento"]');
const secaoConfirmacao = document.querySelector("#confirmacao");
const mensagemConfirmacao = document.querySelector("#mensagemConfirmacao");
const codigoRetirada = document.querySelector("#codigoRetirada");
const statusPedido = document.querySelector("#statusPedido");
const selectCanal = document.querySelector("#canal");
const selectRetirada = document.querySelector("#retirada");
const observacaoPedido = document.querySelector("#observacao");
const linhaStatus = document.querySelector("#linhaStatus");
const mensagemStatus = document.querySelector("#mensagemStatus");
const filaPedidos = document.querySelector("#filaPedidos");
const motivoCancelamento = document.querySelector("#motivoCancelamento");
const mensagemCozinha = document.querySelector("#mensagemCozinha");
const indicadoresUnidades = document.querySelector("#indicadoresUnidades");
const unidadeGerente = document.querySelector("#unidadeGerente");
const disponibilidadeItens = document.querySelector("#disponibilidadeItens");
const promocaoCuscuz = document.querySelector("#promocaoCuscuz");
const mensagemGerente = document.querySelector("#mensagemGerente");
const listaAuditoria = document.querySelector("#listaAuditoria");
const feedback = document.querySelector("#feedback");
const botoesNavegacao = document.querySelectorAll("[data-ir]");
const telas = document.querySelectorAll("[data-tela]");
const botaoNovoPedido = document.querySelector("#botaoNovoPedido");
const botoesCanal = document.querySelectorAll("[data-canal]");
const descricaoCanal = document.querySelector("#descricaoCanal");
const subtituloCanal = document.querySelector("#subtituloCanal");

// Carrinho guarda só id e quantidade. Nome e preço vêm da lista de itens.
let carrinho = [];
let clienteLogado = null;
const saldoPontosTeste = 120;
let pagamentoEmProcessamento = false;
let pedidoPago = false;
let codigoPedidoAtual = null;
let pedidoAtual = null;
const rotulosStatus = {
  recebido: "Recebido",
  preparo: "Em preparo",
  pronto: "Pronto para retirada",
  retirado: "Retirado",
  cancelado: "Cancelado"
};
const ordemStatus = ["recebido", "preparo", "pronto", "retirado"];
const indicadores = {
  recife: { pedidos: 128, vendas: 3420.5, cancelamentos: 3, descontos: 214.8 },
  fortaleza: { pedidos: 96, vendas: 2518.2, cancelamentos: 2, descontos: 132.4 },
  salvador: { pedidos: 74, vendas: 1789.9, cancelamentos: 5, descontos: 98.7 }
};
let auditoria = [
  { usuario: "gerente.recife", acao: "Desconto de campanha aplicado", motivo: "Promoção café da manhã", quando: "hoje, 07:42" },
  { usuario: "atendente.fortaleza", acao: "Pedido RN-0987 cancelado", motivo: "Cliente desistiu", quando: "hoje, 08:15" },
  { usuario: "gerente.salvador", acao: "Item marcado indisponível", motivo: "Cozinha reduzida sem tapioca", quando: "hoje, 09:03" }
];
let fila = [
  { codigo: "RN-1024", unidade: "Recife - Matriz", canal: "totem", retirada: "balcao", itens: ["1x Tapioca de carne seca"], total: 22.9, status: "preparo", observacao: "" },
  { codigo: "RN-1025", unidade: "Recife - Matriz", canal: "app", retirada: "rapida", itens: ["1x Cuscuz recheado", "1x Suco de cajá"], total: 27.8, status: "pronto", observacao: "Pouco açúcar no suco" }
];

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

let feedbackTimeout = null;

function mostrarFeedback(mensagem) {
  feedback.textContent = mensagem;
  feedback.hidden = false;
  clearTimeout(feedbackTimeout);
  feedbackTimeout = setTimeout(() => { feedback.hidden = true; }, 3600);
}

function mostrarTela(nome) {
  telas.forEach((tela) => { tela.hidden = tela.dataset.tela !== nome; });
  botoesNavegacao.forEach((botao) => {
    botao.classList.toggle("ativo", botao.dataset.ir === nome);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

const textosCanal = {
  app: {
    subtitulo: "Aplicativo: peça pelo celular e retire sem fila",
    descricao: "Modo aplicativo: layout compacto de celular, jornada rápida e retirada rápida como padrão.",
    feedback: "Modo aplicativo ativado: layout compacto."
  },
  web: {
    subtitulo: "Web: cardápio amplo no computador",
    descricao: "Modo web: tela larga de computador, cardápio em quatro colunas e mais espaço para comparar itens.",
    feedback: "Modo web ativado: layout largo de computador."
  },
  totem: {
    subtitulo: "Totem da loja: toque nos botões grandes",
    descricao: "Modo totem: parecido com a web, usando a largura da tela, mas com botões e letras um pouco maiores para tocar na loja.",
    feedback: "Modo totem ativado: tela larga e botões um pouco maiores."
  },
  balcao: {
    subtitulo: "Balcão: atendimento assistido pela equipe",
    descricao: "Modo balcão: visão do atendente, com acesso à cozinha e ao gerente/matriz.",
    feedback: "Modo balcão ativado: telas da equipe liberadas."
  }
};

function aplicarCanal(canal, avisar = true) {
  const texto = textosCanal[canal] || textosCanal.app;
  selectCanal.value = canal;
  document.body.className = `canal-${canal}`;
  subtituloCanal.textContent = texto.subtitulo;
  descricaoCanal.textContent = texto.descricao;
  botoesCanal.forEach((botao) => {
    botao.classList.toggle("ativo", botao.dataset.canal === canal);
    botao.setAttribute("aria-pressed", botao.dataset.canal === canal ? "true" : "false");
  });
  botoesNavegacao.forEach((botao) => {
    if (botao.hasAttribute("data-interno")) botao.hidden = canal !== "balcao";
  });

  if (canal === "totem" || canal === "balcao") selectRetirada.value = "balcao";
  if (canal === "app" || canal === "web") selectRetirada.value = "rapida";

  const telaInternaAberta = [...telas].some((tela) => !tela.hidden && ["cozinha", "gerente"].includes(tela.dataset.tela));
  if (canal !== "balcao" && telaInternaAberta) mostrarTela("cardapio");
  if (avisar) mostrarFeedback(texto.feedback);
}

function carregarUnidades() {
  const opcoes = unidades
    .map((unidade) => `<option value="${unidade.id}">${unidade.nome}</option>`)
    .join("");
  selectUnidade.innerHTML = opcoes;
  unidadeGerente.innerHTML = opcoes;
}

function mostrarCardapio() {
  const unidade = unidades.find((item) => item.id === selectUnidade.value);
  avisoUnidade.textContent = `Unidade ${unidade.nome} - cozinha ${unidade.cozinha}. Itens indisponíveis aparecem bloqueados.`;

  listaItens.innerHTML = itens.map((item) => {
    const disponivel = item.unidades.includes(unidade.id);
    return `
      <article class="item">
        <img class="foto-prato" src="${item.imagem}" alt="${item.alt}" loading="lazy">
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
  mostrarFeedback(`${item.nome} adicionado. Toque em Carrinho para revisar.`);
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

function calcularDesconto() {
  if (!promocaoCuscuz.checked) return 0;
  const linha = carrinho.find((item) => item.id === 1);
  if (!linha) return 0;
  const cuscuz = itens.find((item) => item.id === 1);
  return cuscuz.preco * linha.quantidade * 0.1;
}

function calcularTotal() {
  return calcularSubtotal() - calcularDesconto();
}

function mostrarCarrinho() {
  const quantidadeTotal = carrinho.reduce((soma, linha) => soma + linha.quantidade, 0);
  const subtotal = calcularSubtotal();
  const desconto = calcularDesconto();
  const total = subtotal - desconto;

  botaoCarrinho.textContent = `Carrinho (${quantidadeTotal})`;
  subtotalElemento.textContent = formatarPreco(subtotal);
  descontoElemento.textContent = formatarPreco(desconto);
  totalElemento.textContent = formatarPreco(total);
  botaoContinuar.disabled = false;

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
  const pontosDoPedido = Math.floor(calcularTotal());
  formularioConta.hidden = tipo !== "conta";

  if (tipo === "visitante") {
    resumoIdentificacao.textContent = "Você está pedindo como visitante.";
    avisoPontos.textContent = "Aviso: pedido como visitante não acumula pontos de fidelidade e não fica no histórico.";
    botaoPagamento.disabled = false;
    atualizarPagamento();
    return;
  }

  if (!clienteLogado) {
    resumoIdentificacao.textContent = "Entre ou crie uma conta de teste para acumular pontos.";
    avisoPontos.textContent = `Com conta e consentimento de fidelidade, este pedido renderia ${pontosDoPedido} pontos após o pagamento aprovado.`;
    botaoPagamento.disabled = false;
    atualizarPagamento();
    return;
  }

  resumoIdentificacao.textContent = `Olá, ${clienteLogado.nome}. Saldo de teste: ${saldoPontosTeste} pontos.`;
  avisoPontos.textContent = consentimentoFidelidade.checked
    ? `Você vai acumular ${pontosDoPedido} pontos neste pedido após o pagamento aprovado.`
    : "Você está logado, mas não autorizou a fidelidade. Sem esse consentimento, este pedido não acumula pontos.";
  botaoPagamento.disabled = false;
  atualizarPagamento();
}

function entrarOuCriarConta() {
  const nome = nomeCliente.value.trim();
  const email = emailCliente.value.trim();
  const senha = senhaCliente.value;

  if (!nome || !email.includes("@") || senha.length < 4) {
    mensagemLogin.textContent = "Preencha nome, e-mail válido e uma senha de teste com pelo menos 4 caracteres.";
    mostrarFeedback("Confira nome, e-mail e senha de teste.");
    clienteLogado = null;
    atualizarIdentificacao();
    return;
  }

  clienteLogado = { nome, email };
  senhaCliente.value = "";
  mensagemLogin.textContent = "Conta de teste ativada nesta tela. Nenhum dado foi enviado ou guardado.";
  mostrarFeedback(`Olá, ${nome}. Conta de teste ativada.`);
  atualizarIdentificacao();
}

function formaPagamentoEscolhida() {
  const opcao = [...opcoesFormaPagamento].find((item) => item.checked);
  return opcao ? opcao.value : "pix";
}

function identificacaoPronta() {
  return tipoClienteEscolhido() === "visitante" || Boolean(clienteLogado);
}

function atualizarPagamento() {
  const forma = formaPagamentoEscolhida();
  const unidade = unidades.find((item) => item.id === selectUnidade.value);
  areaPix.hidden = forma !== "pix";
  areaCartao.hidden = forma !== "cartao";

  if (pedidoPago) {
    resumoPagamento.textContent = `Pedido ${codigoPedidoAtual} pago e liberado para a cozinha.`;
    botaoPagar.disabled = false;
    botaoPagar.textContent = "Pagamento já aprovado - ver pedido";
    return;
  }

  if (carrinho.length === 0) {
    resumoPagamento.textContent = "Complete o carrinho e a identificação para pagar.";
  } else if (!identificacaoPronta()) {
    resumoPagamento.textContent = "Entre ou crie uma conta de teste, ou continue como visitante, para liberar o pagamento.";
  } else {
    resumoPagamento.textContent = `Unidade ${unidade.nome}. Total ${formatarPreco(calcularTotal())} via ${forma === "pix" ? "Pix" : "cartão"}.`;
  }

  botaoPagar.disabled = pagamentoEmProcessamento;
  botaoPagar.textContent = pagamentoEmProcessamento
    ? "Aguardando retorno do serviço externo..."
    : "Enviar ao serviço externo de pagamento";
}

function validarCartaoTeste() {
  const numero = numeroCartao.value.replace(/\D/g, "");
  const validade = validadeCartao.value.trim();
  const cvv = cvvCartao.value.replace(/\D/g, "");
  return numero.length >= 12 && /^\d{2}\/\d{2}$/.test(validade) && cvv.length >= 3;
}

function processarPagamento() {
  if (pagamentoEmProcessamento) return;
  if (pedidoPago) {
    mostrarTela("pedido");
    mostrarFeedback("Este pedido já foi pago. Mostrando o acompanhamento.");
    return;
  }

  if (carrinho.length === 0 || !identificacaoPronta()) {
    mensagemPagamento.textContent = carrinho.length === 0
      ? "Seu carrinho está vazio. Adicione um item no cardápio antes de pagar."
      : "Falta concluir a identificação: continue como visitante ou entre na conta de teste.";
    mostrarFeedback(mensagemPagamento.textContent);
    mostrarTela(carrinho.length === 0 ? "cardapio" : "identificacao");
    atualizarPagamento();
    return;
  }

  const forma = formaPagamentoEscolhida();
  if (forma === "cartao" && !validarCartaoTeste()) {
    mensagemPagamento.textContent = "Confira os dados fictícios do cartão: número com pelo menos 12 dígitos, validade MM/AA e CVV com 3 dígitos.";
    mostrarFeedback("Confira os dados fictícios do cartão.");
    return;
  }

  pagamentoEmProcessamento = true;
  mensagemPagamento.textContent = forma === "pix"
    ? "Solicitação enviada. Aguardando confirmação do Pix pelo serviço externo..."
    : "Solicitação enviada. Processando cartão no serviço externo...";
  atualizarPagamento();

  setTimeout(() => {
    pagamentoEmProcessamento = false;
    const resultado = resultadoSimulado.value;

    if (resultado === "aprovado") {
      pedidoPago = true;
      codigoPedidoAtual = `RN-${Math.floor(1000 + Math.random() * 9000)}`;
      const pontos = Math.floor(calcularTotal());
      const pontuou = tipoClienteEscolhido() === "conta" && clienteLogado && consentimentoFidelidade.checked;
      mensagemPagamento.textContent = "Pagamento aprovado pelo serviço externo. Pedido liberado para a cozinha.";
      mensagemConfirmacao.textContent = pontuou
        ? `Pagamento aprovado. Você acumulou ${pontos} pontos. Novo saldo de teste: ${saldoPontosTeste + pontos} pontos.`
        : "Pagamento aprovado. Pedido sem acúmulo de pontos, conforme a identificação e o consentimento escolhidos.";
      codigoRetirada.textContent = codigoPedidoAtual;
      statusPedido.textContent = "Recebido";
      criarPedidoAtual(codigoPedidoAtual);
      numeroCartao.value = "";
      validadeCartao.value = "";
      cvvCartao.value = "";
      mostrarTela("pedido");
      mostrarFeedback("Pagamento aprovado. Pedido liberado para a cozinha.");
      atualizarPagamento();
      return;
    }

    if (resultado === "recusado") {
      mensagemPagamento.textContent = "Pagamento recusado pelo serviço externo. O pedido não foi para a cozinha. Confira os dados ou troque a forma de pagamento e tente novamente, sem duplicar o pedido.";
    } else if (resultado === "expirado") {
      if (forma === "pix") codigoPix.textContent = `PIX-TESTE-RAIZES-${Math.floor(1000 + Math.random() * 9000)}`;
      mensagemPagamento.textContent = forma === "pix"
        ? "Pix expirado ou não confirmado. Geramos um novo código fictício. O pedido continua aguardando pagamento e não foi duplicado."
        : "Pagamento não confirmado pelo serviço externo. Confira e tente novamente, sem duplicar o pedido.";
    } else {
      mensagemPagamento.textContent = "Falha de comunicação com o serviço externo. Não foi possível confirmar agora. Tente novamente; o sistema impede pedido e cobrança duplicados.";
    }

    mostrarFeedback(mensagemPagamento.textContent);
    atualizarPagamento();
  }, 900);
}

function criarPedidoAtual(codigo) {
  const unidade = unidades.find((item) => item.id === selectUnidade.value);
  pedidoAtual = {
    codigo,
    unidadeId: unidade.id,
    unidade: unidade.nome,
    canal: selectCanal.value,
    retirada: selectRetirada.value,
    itens: carrinho.map((linha) => {
      const item = itens.find((produto) => produto.id === linha.id);
      return `${linha.quantidade}x ${item.nome}`;
    }),
    total: calcularTotal(),
    status: "recebido",
    observacao: observacaoPedido.value.trim()
  };
  fila = [pedidoAtual, ...fila];
  indicadores[pedidoAtual.unidadeId].pedidos += 1;
  indicadores[pedidoAtual.unidadeId].vendas += pedidoAtual.total;
  indicadores[pedidoAtual.unidadeId].descontos += calcularDesconto();
  mostrarIndicadores();
  mostrarFila();
  mostrarStatusCliente();
}

function mostrarStatusCliente() {
  if (!pedidoAtual) return;
  statusPedido.textContent = rotulosStatus[pedidoAtual.status];
  const indiceAtual = ordemStatus.indexOf(pedidoAtual.status);

  linhaStatus.querySelectorAll("li").forEach((item) => {
    const indice = ordemStatus.indexOf(item.dataset.status);
    item.classList.toggle("ativo", indice === indiceAtual);
    item.classList.toggle("concluido", indiceAtual >= 0 && indice < indiceAtual);
  });

  const mensagens = {
    recebido: "Pedido recebido pela cozinha.",
    preparo: "Seu pedido está sendo preparado.",
    pronto: `Pedido pronto. Informe o código ${pedidoAtual.codigo} na retirada.`,
    retirado: "Retirada confirmada pelo atendente. Bom apetite!",
    cancelado: "Pedido cancelado pela unidade. O motivo fica registrado para auditoria."
  };
  mensagemStatus.textContent = mensagens[pedidoAtual.status];
}

function textoBotaoStatus(pedido) {
  if (pedido.status === "recebido") return "Iniciar preparo";
  if (pedido.status === "preparo") return "Marcar pronto";
  if (pedido.status === "pronto") return "Confirmar retirada";
  return "Finalizado";
}

function mostrarFila() {
  filaPedidos.innerHTML = fila.map((pedido) => `
    <article class="pedido-fila">
      <h3>${pedido.codigo} - ${rotulosStatus[pedido.status]}</h3>
      <p>${pedido.unidade} | canal: ${pedido.canal} | retirada: ${pedido.retirada === "rapida" ? "rápida" : "balcão"}</p>
      <p>${pedido.itens.join(", ")}</p>
      ${pedido.observacao ? `<p><strong>Observação:</strong> ${pedido.observacao}</p>` : ""}
      <p><strong>Total:</strong> ${formatarPreco(pedido.total)}</p>
      <div class="acoes-pedido">
        <button type="button" data-avancar="${pedido.codigo}" ${["retirado", "cancelado"].includes(pedido.status) ? "disabled" : ""}>${textoBotaoStatus(pedido)}</button>
        ${pedidoAtual && pedido.codigo === pedidoAtual.codigo && !["retirado", "cancelado"].includes(pedido.status)
          ? `<button type="button" class="botao-remover" data-cancelar="${pedido.codigo}">Cancelar pedido atual</button>`
          : ""}
      </div>
    </article>
  `).join("");
}

function avancarStatus(codigo) {
  const pedido = fila.find((item) => item.codigo === codigo);
  if (!pedido) return;
  const indice = ordemStatus.indexOf(pedido.status);
  if (indice < 0 || indice >= ordemStatus.length - 1) return;
  pedido.status = ordemStatus[indice + 1];
  mensagemCozinha.textContent = `Pedido ${pedido.codigo} atualizado para ${rotulosStatus[pedido.status]}.`;
  mostrarFeedback(mensagemCozinha.textContent);
  mostrarFila();
  mostrarStatusCliente();
}

function cancelarPedidoAtual() {
  if (!pedidoAtual || ["retirado", "cancelado"].includes(pedidoAtual.status)) return;
  if (!motivoCancelamento.value) {
    mensagemCozinha.textContent = "Selecione o motivo do cancelamento para registrar na auditoria.";
    mostrarFeedback(mensagemCozinha.textContent);
    return;
  }
  pedidoAtual.status = "cancelado";
  pedidoAtual.motivoCancelamento = motivoCancelamento.value;
  indicadores[pedidoAtual.unidadeId].cancelamentos += 1;
  registrarAuditoria("atendente." + pedidoAtual.unidadeId, `Pedido ${pedidoAtual.codigo} cancelado`, motivoCancelamento.value);
  mostrarIndicadores();
  mensagemCozinha.textContent = `Pedido ${pedidoAtual.codigo} cancelado. Motivo registrado: ${motivoCancelamento.value}.`;
  mostrarFeedback(mensagemCozinha.textContent);
  mostrarFila();
  mostrarStatusCliente();
}

function registrarAuditoria(usuario, acao, motivo) {
  const agora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  auditoria = [{ usuario, acao, motivo, quando: `hoje, ${agora}` }, ...auditoria];
  mostrarAuditoria();
}

function mostrarIndicadores() {
  indicadoresUnidades.innerHTML = unidades.map((unidade) => {
    const dados = indicadores[unidade.id];
    const ticket = dados.pedidos ? dados.vendas / dados.pedidos : 0;
    return `
      <article class="item">
        <h3>${unidade.nome}</h3>
        <p>Pedidos hoje: <strong>${dados.pedidos}</strong></p>
        <p>Vendas: <strong>${formatarPreco(dados.vendas)}</strong></p>
        <p>Ticket médio: <strong>${formatarPreco(ticket)}</strong></p>
        <p>Cancelamentos: <strong>${dados.cancelamentos}</strong></p>
        <p>Descontos: <strong>${formatarPreco(dados.descontos)}</strong></p>
      </article>
    `;
  }).join("");
}

function mostrarAuditoria() {
  listaAuditoria.innerHTML = auditoria.map((registro) => `
    <li><strong>${registro.quando}</strong> - ${registro.usuario}: ${registro.acao}. Motivo: ${registro.motivo}.</li>
  `).join("");
}

function mostrarDisponibilidadeGerente() {
  const unidadeId = unidadeGerente.value;
  disponibilidadeItens.innerHTML = itens.map((item) => `
    <label>
      <input type="checkbox" data-disponibilidade="${item.id}" ${item.unidades.includes(unidadeId) ? "checked" : ""}>
      ${item.nome} disponível nesta unidade
    </label>
  `).join("");
}

function alterarDisponibilidade(id, disponivel) {
  const unidadeId = unidadeGerente.value;
  const unidade = unidades.find((item) => item.id === unidadeId);
  const item = itens.find((produto) => produto.id === id);
  if (!item) return;

  if (disponivel && !item.unidades.includes(unidadeId)) item.unidades.push(unidadeId);
  if (!disponivel) item.unidades = item.unidades.filter((idUnidade) => idUnidade !== unidadeId);

  mensagemGerente.textContent = `${item.nome} ficou ${disponivel ? "disponível" : "indisponível"} em ${unidade.nome}.`;
  mostrarFeedback(mensagemGerente.textContent);
  registrarAuditoria(`gerente.${unidadeId}`, `${item.nome} ${disponivel ? "ativado" : "marcado indisponível"}`, "Ajuste local dentro do padrão da franquia");
  limparItensIndisponiveis();
  mostrarCardapio();
  mostrarCarrinho();
}

function mostrarGerente() {
  mostrarIndicadores();
  mostrarDisponibilidadeGerente();
  mostrarAuditoria();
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

botaoCarrinho.addEventListener("click", () => mostrarTela("carrinho"));

botoesNavegacao.forEach((botao) => {
  botao.addEventListener("click", () => {
    mostrarTela(botao.dataset.ir);
    if (botao.dataset.ir === "pedido" && !pedidoAtual) {
      mostrarFeedback("Nenhum pedido pago ainda.");
    }
  });
});

botaoContinuar.addEventListener("click", () => {
  if (carrinho.length === 0) {
    mensagemCarrinho.textContent = "Seu carrinho está vazio. Adicione pelo menos um item para seguir.";
    mostrarFeedback("Adicione um item no cardápio para seguir.");
    mostrarTela("cardapio");
    return;
  }
  mostrarTela("identificacao");
  mostrarFeedback("Carrinho revisado. Agora escolha visitante ou conta.");
});

opcoesTipoCliente.forEach((opcao) => {
  opcao.addEventListener("change", atualizarIdentificacao);
});

botaoEntrar.addEventListener("click", entrarOuCriarConta);
consentimentoFidelidade.addEventListener("change", atualizarIdentificacao);
consentimentoCampanhas.addEventListener("change", atualizarIdentificacao);

botaoPagamento.addEventListener("click", () => {
  if (carrinho.length === 0) {
    mostrarFeedback("Seu carrinho está vazio. Adicione um item primeiro.");
    mostrarTela("cardapio");
    return;
  }
  if (!identificacaoPronta()) {
    mensagemLogin.textContent = "Entre ou crie a conta de teste para seguir, ou volte para a opção visitante.";
    mostrarFeedback("Falta entrar na conta de teste ou escolher visitante.");
    return;
  }
  atualizarPagamento();
  mostrarTela("pagamento");
  mostrarFeedback("Identificação concluída. Escolha Pix ou cartão.");
});

opcoesFormaPagamento.forEach((opcao) => {
  opcao.addEventListener("change", atualizarPagamento);
});

botaoPagar.addEventListener("click", processarPagamento);

filaPedidos.addEventListener("click", (evento) => {
  const avancar = evento.target.closest("[data-avancar]");
  const cancelar = evento.target.closest("[data-cancelar]");
  if (avancar) avancarStatus(avancar.dataset.avancar);
  if (cancelar) cancelarPedidoAtual();
});

unidadeGerente.addEventListener("change", mostrarDisponibilidadeGerente);

disponibilidadeItens.addEventListener("change", (evento) => {
  const caixa = evento.target.closest("[data-disponibilidade]");
  if (caixa) alterarDisponibilidade(Number(caixa.dataset.disponibilidade), caixa.checked);
});

promocaoCuscuz.addEventListener("change", () => {
  mensagemGerente.textContent = promocaoCuscuz.checked
    ? "Promoção ativada: 10% de desconto no cuscuz recheado, visível no carrinho."
    : "Promoção do cuscuz desativada.";
  registrarAuditoria(`gerente.${unidadeGerente.value}`, promocaoCuscuz.checked ? "Promoção do cuscuz ativada" : "Promoção do cuscuz desativada", "Campanha local aprovada pela matriz");
  mostrarCarrinho();
});

botaoNovoPedido.addEventListener("click", () => {
  carrinho = [];
  pedidoPago = false;
  pedidoAtual = null;
  codigoPedidoAtual = null;
  observacaoPedido.value = "";
  resultadoSimulado.value = "aprovado";
  mensagemConfirmacao.textContent = "Nenhum pedido pago ainda. Monte o carrinho e conclua o pagamento simulado.";
  codigoRetirada.textContent = "-";
  statusPedido.textContent = "Aguardando pagamento";
  mensagemStatus.textContent = "";
  mensagemPagamento.textContent = "Pedido aguardando pagamento. Ele só vai para a cozinha depois da aprovação.";
  mostrarCarrinho();
  atualizarPagamento();
  mostrarTela("cardapio");
  mostrarFeedback("Novo pedido iniciado. Escolha os itens no cardápio.");
});

botoesCanal.forEach((botao) => {
  botao.addEventListener("click", () => aplicarCanal(botao.dataset.canal));
});

selectCanal.addEventListener("change", () => aplicarCanal(selectCanal.value));

selectUnidade.addEventListener("change", () => {
  limparItensIndisponiveis();
  mostrarCardapio();
  mostrarCarrinho();
});

carregarUnidades();
mostrarCardapio();
mostrarCarrinho();
atualizarIdentificacao();
atualizarPagamento();
mostrarFila();
mostrarGerente();
aplicarCanal(selectCanal.value, false);
mostrarTela("cardapio");
