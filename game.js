// ==========================================
// JOGO: STRAWBERRY (Educação Financeira)
// ==========================================

// Configuração das 5 fases evolutivas do jogo
const FASES = [
  {
    numero: 1,
    nomeCenario: "Rua",
    classePista: "cenario-rua",
    metaSementes: 5,
    velocidade: 2.3,
    ganhoVenda: 15,
    pergunta: "Você vendeu os morangos da Rua e juntou 15 dimas. Qual item cabe no seu bolso sobrando dinheiro?",
    opcoes: [
      { texto: "Cerca de madeira simples", preco: 10, correto: true, itemHorta: "🪵 Cerca Simples", explicacao: "Certo! 15 - 10 = 5 dimas. Você comprou a cerca e ainda ficou com 5 dimas de reserva!" },
      { texto: "Estufa de vidro luxuosa", preco: 20, correto: false, itemHorta: "", explicacao: "Ops! A estufa custa 20 dimas, mas você só tem 15. Faltam 5 dimas!" },
      { texto: "Fonte de pedra gigante", preco: 18, correto: false, itemHorta: "", explicacao: "Cuidado! 18 dimas é maior que os 15 dimas que você possui." }
    ]
  },
  {
    numero: 2,
    nomeCenario: "Praça",
    classePista: "cenario-praca",
    metaSementes: 6,
    velocidade: 2.8,
    ganhoVenda: 20,
    pergunta: "Agora você tem 25 dimas no total! Você quer regar os morangos e guardar 10 dimas. O que comprar?",
    opcoes: [
      { texto: "Regador automático", preco: 15, correto: true, itemHorta: "🚿 Regador", explicacao: "Excelente! 25 - 15 = 10 dimas. Você equipou a horta e guardou exatamente 10 dimas!" },
      { texto: "Placa luminosa cara", preco: 22, correto: false, itemHorta: "", explicacao: "Se gastar 22 dimas, sobram só 3 dimas (menos que os 10 que você queria guardar)." },
      { texto: "Carrinho de mão dourado", preco: 25, correto: false, itemHorta: "", explicacao: "Gastando todos os 25 dimas, você ficaria zerado e sem reserva!" }
    ]
  },
  {
    numero: 3,
    nomeCenario: "Praia",
    classePista: "cenario-praia",
    metaSementes: 7,
    velocidade: 3.3,
    ganhoVenda: 25,
    pergunta: "Com 35 dimas na carteira, você precisa de proteção contra o sol sem gastar mais que a metade do saldo. Escolha:",
    opcoes: [
      { texto: "Toldo de palha (16 dimas)", preco: 16, correto: true, itemHorta: "⛱️ Toldo Solar", explicacao: "Perfeito! A metade de 35 é 17,5. Como 16 é menor que 17,5, você economizou bastante!" },
      { texto: "Cobertura térmica (20 dimas)", preco: 20, correto: false, itemHorta: "", explicacao: "20 dimas passa da metade de 35 (que é 17,5). Escolha uma opção mais barata!" },
      { texto: "Quiosque completo (34 dimas)", preco: 34, correto: false, itemHorta: "", explicacao: "34 dimas quase zera seu saldo e passa muito da metade!" }
    ]
  },
  {
    numero: 4,
    nomeCenario: "Parque",
    classePista: "cenario-parque",
    metaSementes: 8,
    velocidade: 3.8,
    ganhoVenda: 30,
    pergunta: "Você tem 49 dimas! Para deixar os morangos doces, escolha o kit de adubo com melhor custo-benefício:",
    opcoes: [
      { texto: "Kit Adubo Orgânico + Plaquinhas", preco: 24, correto: true, itemHorta: "🌿 Adubo e Placas", explicacao: "Muito bem! 49 - 24 = 25 dimas. Você levou dois itens úteis e ainda manteve 25 dimas!" },
      { texto: "Apenas 1 saco de adubo importado", preco: 45, correto: false, itemHorta: "", explicacao: "45 dimas por um único saco é muito caro e deixa você com apenas 4 dimas." },
      { texto: "Enfeite de jardim sem utilidade", preco: 30, correto: false, itemHorta: "", explicacao: "O enfeite custa 30 dimas e não ajuda os morangos a crescerem!" }
    ]
  },
  {
    numero: 5,
    nomeCenario: "Horta Completa",
    classePista: "cenario-horta",
    metaSementes: 9,
    velocidade: 4.3,
    ganhoVenda: 35,
    pergunta: "Última etapa! Com 60 dimas, compre a barraquinha final para vender seus morangos e ainda sobrar 20 dimas:",
    opcoes: [
      { texto: "Barraca Feira do Morango", preco: 40, correto: true, itemHorta: "🏪 Barraca Strawberry", explicacao: "Sensacional! 60 - 40 = 20 dimas. Sua horta está completa e com dinheiro em caixa!" },
      { texto: "Barraca Gigante de Luxo", preco: 55, correto: false, itemHorta: "", explicacao: "60 - 55 = 5 dimas. Sobrou menos que os 20 dimas planejados!" },
      { texto: "Caminhão de entregas", preco: 65, correto: false, itemHorta: "", explicacao: "65 dimas é mais do que os 60 dimas que você tem agora!" }
    ]
  }
];

// Estado atual do jogo
let estado = {
  faseAtual: 0,
  dimas: 0,
  pontuacao: 0,
  genero: "feminino",
  corRoupa: "#e11d48",
  faixaJogador: 1, // 0 = esquerda, 1 = meio, 2 = direita
  sementesNaFase: 0,
  vidas: 3,
  corridaAtiva: false,
  objetosPista: [],
  itensComprados: ["🍓 Canteiro Inicial"],
  tempoInicio: Date.now(),
  loopId: null,
  geradorId: null
};

// Elementos principais da tela
const telas = {
  inicio: document.getElementById("tela-inicio"),
  corrida: document.getElementById("tela-corrida"),
  loja: document.getElementById("tela-loja"),
  feedback: document.getElementById("tela-feedback"),
  fim: document.getElementById("tela-fim")
};

const elIndicadorFase = document.getElementById("indicador-fase");
const elSaldoDimas = document.getElementById("saldo-dimas");
const elPista = document.getElementById("pista");
const elJogador = document.getElementById("jogador");
const elJogadorRosto = document.getElementById("jogador-rosto");
const elCamadaObjetos = document.getElementById("camada-objetos");
const elSementesColetadas = document.getElementById("sementes-coletadas");
const elSementesMeta = document.getElementById("sementes-meta");
const elVidasCorrida = document.getElementById("vidas-corrida");

// ==========================================
// INTEGRAÇÃO COM O PORTAL (CONTRATO VRGAME)
// ==========================================
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    const escuro = dados.theme === "dark";
    document.body.classList.toggle("tema-escuro", escuro);
    notificarAlturaPortal();
  }

  if (dados.type === "vrgame:fullscreen") {
    notificarAlturaPortal();
  }
});

window.addEventListener("resize", notificarAlturaPortal);

// ==========================================
// CONTROLE DE TELAS E INTERFACE
// ==========================================
function mostrarTela(nomeTela) {
  Object.values(telas).forEach((tela) => tela.classList.remove("ativa"));
  telas[nomeTela].classList.add("ativa");
  notificarAlturaPortal();
}

function atualizarCabecalho() {
  const fase = FASES[estado.faseAtual] || FASES[FASES.length - 1];
  elIndicadorFase.textContent = `Fase ${fase.numero}/5: ${fase.nomeCenario}`;
  elSaldoDimas.textContent = estado.dimas;
}

// Botão manual de tema claro/escuro
document.getElementById("btn-tema").addEventListener("click", () => {
  document.body.classList.toggle("tema-escuro");
  notificarAlturaPortal();
});

// ==========================================
// TELA 1: CUSTOMIZAÇÃO DA SKIN
// ==========================================
document.querySelectorAll(".btn-skin").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".btn-skin").forEach((b) => b.classList.remove("selecionado"));
    botao.classList.add("selecionado");
    estado.genero = botao.dataset.genero;
    elJogadorRosto.textContent = estado.genero === "feminino" ? "👧🏽" : "👦🏽";
  });
});

document.querySelectorAll(".btn-cor").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".btn-cor").forEach((b) => b.classList.remove("selecionado"));
    botao.classList.add("selecionado");
    estado.corRoupa = botao.dataset.cor;
    elJogador.style.setProperty("--cor-roupa", estado.corRoupa);
  });
});

document.getElementById("btn-iniciar").addEventListener("click", () => {
  estado.tempoInicio = Date.now();
  iniciarCorrida();
});

// ==========================================
// TELA 2: CORRIDA PARA COLETAR SEMENTES
// ==========================================
function moverJogador(direcao) {
  if (!estado.corridaAtiva) return;
  estado.faixaJogador = Math.max(0, Math.min(2, estado.faixaJogador + direcao));
  elJogador.style.left = `${estado.faixaJogador * 33.33}%`;
}

document.getElementById("btn-esquerda").addEventListener("click", () => moverJogador(-1));
document.getElementById("btn-direita").addEventListener("click", () => moverJogador(1));

window.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowLeft" || evento.key === "a" || evento.key === "A") {
    moverJogador(-1);
  } else if (evento.key === "ArrowRight" || evento.key === "d" || evento.key === "D") {
    moverJogador(1);
  }
});

function iniciarCorrida() {
  const fase = FASES[estado.faseAtual];
  atualizarCabecalho();

  // Configura cenário visual da pista
  elPista.className = `pista ${fase.classePista}`;
  estado.faixaJogador = 1;
  elJogador.style.left = "33.33%";
  estado.sementesNaFase = 0;
  estado.vidas = 3;
  estado.objetosPista = [];
  elCamadaObjetos.innerHTML = "";

  elSementesColetadas.textContent = "0";
  elSementesMeta.textContent = fase.metaSementes;
  elVidasCorrida.textContent = "❤️❤️❤️";

  mostrarTela("corrida");
  estado.corridaAtiva = true;

  // Cria sementes e obstáculos periodicamente
  estado.geradorId = setInterval(criarObjetoNaPista, 850);
  estado.loopId = requestAnimationFrame(atualizarCorrida);
}

function criarObjetoNaPista() {
  if (!estado.corridaAtiva) return;

  const faixaAleatoria = Math.floor(Math.random() * 3);
  // 60% de chance de ser semente, 40% de ser obstáculo (pedra ou tronco)
  const ehSemente = Math.random() < 0.6;

  const elemento = document.createElement("div");
  elemento.className = "objeto-pista";
  elemento.style.left = `${faixaAleatoria * 33.33}%`;
  elemento.style.top = "-30px";
  elemento.textContent = ehSemente ? "🌱" : "🪨";
  elCamadaObjetos.appendChild(elemento);

  estado.objetosPista.push({
    elemento,
    faixa: faixaAleatoria,
    y: -30,
    tipo: ehSemente ? "semente" : "obstaculo"
  });
}

function atualizarCorrida() {
  if (!estado.corridaAtiva) return;

  const fase = FASES[estado.faseAtual];
  const alturaPista = elPista.clientHeight || 290;

  for (let i = estado.objetosPista.length - 1; i >= 0; i--) {
    const obj = estado.objetosPista[i];
    obj.y += fase.velocidade;
    obj.elemento.style.top = `${obj.y}px`;

    // Verifica colisão na área do jogador (entre 215px e 265px)
    const bateuFaixa = obj.faixa === estado.faixaJogador;
    const bateuAltura = obj.y >= alturaPista - 75 && obj.y <= alturaPista - 20;

    if (bateuFaixa && bateuAltura) {
      obj.elemento.remove();
      estado.objetosPista.splice(i, 1);

      if (obj.tipo === "semente") {
        estado.sementesNaFase++;
        estado.pontuacao += 10;
        elSementesColetadas.textContent = estado.sementesNaFase;

        if (estado.sementesNaFase >= fase.metaSementes) {
          encerrarCorridaComSucesso();
          return;
        }
      } else {
        estado.vidas--;
        elVidasCorrida.textContent = "❤️".repeat(Math.max(0, estado.vidas)) || "💔";

        if (estado.vidas <= 0) {
          pararTimersCorrida();
          mostrarFeedback(
            false,
            "🪨",
            "Você bateu nos obstáculos!",
            "Desvie das pedras para não derrubar suas sementes. Vamos tentar essa pista de novo!",
            () => iniciarCorrida(),
            "Tentar Pista Novamente"
          );
          return;
        }
      }
      continue;
    }

    // Remove objetos que saíram da tela
    if (obj.y > alturaPista + 20) {
      obj.elemento.remove();
      estado.objetosPista.splice(i, 1);
    }
  }

  estado.loopId = requestAnimationFrame(atualizarCorrida);
}

function pararTimersCorrida() {
  estado.corridaAtiva = false;
  clearInterval(estado.geradorId);
  cancelAnimationFrame(estado.loopId);
}

function encerrarCorridaComSucesso() {
  pararTimersCorrida();
  const fase = FASES[estado.faseAtual];
  estado.dimas += fase.ganhoVenda;
  atualizarCabecalho();
  abrirLojaHorta();
}

// ==========================================
// TELA 3: HORTA E DESAFIO DE COMPRA
// ==========================================
function abrirLojaHorta() {
  const fase = FASES[estado.faseAtual];
  document.getElementById("texto-colheita").textContent =
    `Você plantou ${fase.metaSementes} sementes, colheu morangos e ganhou +${fase.ganhoVenda} dimas! Saldo atual: ${estado.dimas} dimas.`;

  // Renderiza os itens atuais da horta
  const elHorta = document.getElementById("visual-horta");
  elHorta.innerHTML = "";
  estado.itensComprados.forEach((item) => {
    const tag = document.createElement("span");
    tag.className = "item-horta-tag";
    tag.textContent = item;
    elHorta.appendChild(tag);
  });

  // Monta o desafio financeiro da fase
  document.getElementById("pergunta-desafio").textContent = fase.pergunta;
  const elOpcoes = document.getElementById("opcoes-compra");
  elOpcoes.innerHTML = "";

  fase.opcoes.forEach((opcao) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-opcao-compra";
    botao.innerHTML = `<span>${opcao.texto}</span><strong>${opcao.preco} 💎</strong>`;
    botao.addEventListener("click", () => avaliarCompra(opcao));
    elOpcoes.appendChild(botao);
  });

  mostrarTela("loja");
}

function avaliarCompra(opcao) {
  if (opcao.correto) {
    estado.dimas -= opcao.preco;
    estado.pontuacao += 50;
    estado.itensComprados.push(opcao.itemHorta);
    atualizarCabecalho();

    const ehUltimaFase = estado.faseAtual === FASES.length - 1;
    mostrarFeedback(
      true,
      "💎",
      "Compra Consciente!",
      opcao.explicacao,
      () => {
        if (ehUltimaFase) {
          finalizarJogo();
        } else {
          estado.faseAtual++;
          iniciarCorrida();
        }
      },
      ehUltimaFase ? "Ver Horta Completa" : `Ir para Fase ${estado.faseAtual + 2}`
    );
  } else {
    estado.pontuacao = Math.max(0, estado.pontuacao - 10);
    mostrarFeedback(
      false,
      "🤔",
      "Atenção ao orçamento!",
      opcao.explicacao,
      () => abrirLojaHorta(),
      "Escolher Outra Opção"
    );
  }
}

// ==========================================
// TELA 4: FEEDBACK EDUCATIVO
// ==========================================
function mostrarFeedback(acertou, icone, titulo, mensagem, acaoBotao, textoBotao) {
  document.getElementById("icone-feedback").textContent = icone;
  document.getElementById("titulo-feedback").textContent = titulo;
  document.getElementById("mensagem-feedback").textContent = mensagem;

  const btnProximo = document.getElementById("btn-proximo");
  btnProximo.textContent = textoBotao;
  btnProximo.onclick = acaoBotao;

  mostrarTela("feedback");
}

// ==========================================
// TELA 5: VITÓRIA E ENVIO AO PORTAL
// ==========================================
function finalizarJogo() {
  const tempoTotalMs = Date.now() - estado.tempoInicio;

  document.getElementById("resumo-final").textContent =
    "Parabéns! Você percorreu todos os cenários, cuidou dos seus dimas com responsabilidade e deixou a horta Strawberry completa!";

  const elHortaFinal = document.getElementById("horta-final");
  elHortaFinal.innerHTML = "";
  estado.itensComprados.forEach((item) => {
    const tag = document.createElement("span");
    tag.className = "item-horta-tag";
    tag.textContent = item;
    elHortaFinal.appendChild(tag);
  });

  document.getElementById("pontuacao-final").textContent = estado.pontuacao;
  document.getElementById("dimas-finais").textContent = estado.dimas;

  mostrarTela("fim");

  // Envia resultado final para o portal escolar
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: estado.pontuacao,
      maxScore: 425,
      timeMs: tempoTotalMs,
      detail: { jogo: "strawberry" }
    },
    "*"
  );
}

document.getElementById("btn-reiniciar").addEventListener("click", () => {
  estado.faseAtual = 0;
  estado.dimas = 0;
  estado.pontuacao = 0;
  estado.itensComprados = ["🍓 Canteiro Inicial"];
  atualizarCabecalho();
  mostrarTela("inicio");
});

// Avisa ao portal que o jogo carregou
window.addEventListener("load", () => {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  notificarAlturaPortal();
});