
const menu = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
if (menu && nav) {
  menu.addEventListener("click", () => nav.classList.toggle("open"));
  document.querySelectorAll("nav a").forEach(a =>
    a.addEventListener("click", () => nav.classList.remove("open"))
  );
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const whatsapp = "5517991828320";
const modal = document.getElementById("formulario-modal");
const campos = document.getElementById("campos-servico");
const titulo = document.getElementById("titulo-formulario");

const camposPorServico = {
  "Currículos e PDF": [
    ["Idade", "idade", "number"],
    ["Endereço", "endereco"],
    ["Escolaridade", "escolaridade"],
    ["Experiência profissional", "experiencia", "textarea"],
    ["Cursos e qualificações", "cursos", "textarea"],
    ["CNH (se tiver)", "cnh"]
  ],
  "Cartões de visita": [
    ["Nome da empresa", "empresa"],
    ["Profissão ou atividade", "profissao"],
    ["Instagram ou redes sociais", "redes"],
    ["Cores desejadas", "cores"],
    ["Informações que devem aparecer no cartão", "detalhes", "textarea"]
  ],
  "Criação de sites": [
    ["Nome da empresa ou projeto", "empresa"],
    ["Qual tipo de site deseja?", "tipo_site"],
    ["Quais páginas ou funções precisa?", "funcoes", "textarea"],
    ["Tem algum site como referência? Informe o link", "referencia"],
    ["Prazo desejado", "prazo"]
  ],
  "Criação de aplicativos": [
    ["Nome do aplicativo ou projeto", "projeto"],
    ["Qual será a finalidade do aplicativo?", "finalidade", "textarea"],
    ["Quais funções deseja incluir?", "funcoes", "textarea"],
    ["Qual plataforma deseja?", "plataforma", "select", ["Android", "iOS", "Android e iOS"]],
    ["Tem algum aplicativo como referência?", "referencia"]
  ]
};

function criarCampo(label, nome, tipo = "text", opcoes = []) {
  const id = "campo-" + nome;
  let campo;

  if (tipo === "textarea") {
    campo = `<textarea id="${id}" name="${nome}"></textarea>`;
  } else if (tipo === "select") {
    campo = `<select id="${id}" name="${nome}">
      <option value="">Selecione uma opção</option>
      ${opcoes.map(opcao => `<option value="${opcao}">${opcao}</option>`).join("")}
    </select>`;
  } else {
    campo = `<input id="${id}" name="${nome}" type="${tipo}">`;
  }

  return `<label for="${id}">${label}</label>${campo}`;
}
function abrirFormulario(servico) {
  titulo.textContent = servico;
  campos.innerHTML =
    criarCampo("Seu nome completo", "nome") +
    criarCampo("Seu WhatsApp", "telefone", "tel") +
    criarCampo("Seu e-mail (opcional)", "email", "email") +
    camposPorServico[servico].map(c => criarCampo(c[0], c[1], c[2], c[3])).join("") +
    criarCampo("Informações adicionais", "adicionais", "textarea");
  modal.classList.add("aberto");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function fecharFormulario() {
  modal.classList.remove("aberto");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".portfolio-card[data-servico]").forEach(card => {
  card.addEventListener("click", () => abrirFormulario(card.dataset.servico));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      abrirFormulario(card.dataset.servico);
    }
  });
});

document.getElementById("fechar-formulario").addEventListener("click", fecharFormulario);
modal.addEventListener("click", e => {
  if (e.target === modal) fecharFormulario();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") fecharFormulario();
});

document.getElementById("formulario-servico").addEventListener("submit", e => {
  e.preventDefault();

  const dados = [...new FormData(e.target).entries()]
    .filter(([chave, valor]) => String(valor).trim());

  const secoes = {
    nome: "👤 *1. DADOS DO CLIENTE*",
    telefone: "👤 *1. DADOS DO CLIENTE*",
    email: "👤 *1. DADOS DO CLIENTE*",
    projeto: "📱 *2. SERVIÇO SOLICITADO*",
    empresa: "📱 *2. SERVIÇO SOLICITADO*",
    finalidade: "🎯 *3. OBJETIVO DO PROJETO*",
    tipo_site: "🎯 *3. OBJETIVO DO PROJETO*",
    funcoes: "⚙️ *4. FUNCIONALIDADES DESEJADAS*",
    plataforma: "🌐 *5. PLATAFORMA*",
    referencia: "💡 *6. REFERÊNCIA*",
    adicionais: "📝 *7. INFORMAÇÕES ADICIONAIS*"
  };

  const rotulos = {
    nome: "Nome",
    telefone: "WhatsApp",
    email: "E-mail",
    projeto: "Nome do projeto",
    empresa: "Nome da empresa",
    finalidade: "Objetivo",
    tipo_site: "Tipo de site",
    funcoes: "Funcionalidades",
    plataforma: "Plataforma",
    referencia: "Referência",
    adicionais: "Informações adicionais",
    idade: "Idade",
    endereco: "Endereço",
    escolaridade: "Escolaridade",
    experiencia: "Experiência profissional",
    cursos: "Cursos e qualificações",
    cnh: "CNH",
    profissao: "Profissão ou atividade",
    redes: "Redes sociais",
    cores: "Cores desejadas",
    detalhes: "Detalhes do cartão",
    prazo: "Prazo desejado"
  };

  const grupos = {};
  for (const [chave, valor] of dados) {
    const secao = secoes[chave] ||
      (["idade", "endereco", "escolaridade", "experiencia",
        "cursos", "cnh", "profissao", "redes", "cores", "detalhes"]
        .includes(chave)
        ? "⚙️ *4. DETALHES DO SERVIÇO*"
        : "📝 *7. OUTRAS INFORMAÇÕES*");

    if (!grupos[secao]) grupos[secao] = [];
    grupos[secao].push(`• ${rotulos[chave] || chave}: ${String(valor).trim()}`);
  }

  const ordem = [
    "👤 *1. DADOS DO CLIENTE*",
    "📱 *2. SERVIÇO SOLICITADO*",
    "🎯 *3. OBJETIVO DO PROJETO*",
    "⚙️ *4. FUNCIONALIDADES DESEJADAS*",
    "⚙️ *4. DETALHES DO SERVIÇO*",
    "🌐 *5. PLATAFORMA*",
    "💡 *6. REFERÊNCIA*",
    "📝 *7. INFORMAÇÕES ADICIONAIS*",
    "📝 *7. OUTRAS INFORMAÇÕES*"
  ];

  const secoesPresentes = ordem
    .filter(secao => grupos[secao])
    .map(secao =>
      `${secao}\n${grupos[secao].join("\n")}`
    );

  const data = new Date().toLocaleString("pt-BR");

  const apresentacoes = {
    "Currículos e PDF": "📄 Quero criar ou atualizar meu currículo profissional, apresentando minhas experiências e qualificações de forma organizada e valorizando meu perfil profissional.",
    "Cartões de visita": "💳 Quero desenvolver um cartão de visita profissional para apresentar minha marca, divulgar meus contatos e transmitir uma imagem de credibilidade.",
    "Criação de sites": "🌐 Quero desenvolver um site moderno e profissional para apresentar minha empresa, fortalecer minha presença na internet e conquistar novos clientes.",
    "Criação de aplicativos": "📱 Quero transformar minha ideia em um aplicativo personalizado, com recursos que atendam às necessidades do meu projeto."
  };

  const servico = titulo.textContent.trim();
  const apresentacao = apresentacoes[servico] || "Tenho interesse em conhecer melhor esse serviço.";

  const mensagem = `🚀 *NOVA SOLICITAÇÃO DE ORÇAMENTO*

━━━━━━━━━━━━━━━━━━━━
💻 *LF DESENVOLVIMENTO*
_Sua ideia, nossa criação!_
━━━━━━━━━━━━━━━━━━━━

📌 *SERVIÇO SOLICITADO*
${servico}

💡 *SOBRE MINHA SOLICITAÇÃO*
${apresentacao}

━━━━━━━━━━━━━━━━━━━━

📋 *DETALHES DO ATENDIMENTO*

${secoesPresentes.join("\n\n━━━━━━━━━━━━━━━━━━━━\n\n")}

━━━━━━━━━━━━━━━━━━━━
📅 *DATA DA SOLICITAÇÃO*
${data}

🌐 *ORIGEM:* Site oficial LF Desenvolvimento

━━━━━━━━━━━━━━━━━━━━
🤝 *PRÓXIMA ETAPA*
Aguardo o contato para analisar minha solicitação, esclarecer dúvidas e receber informações sobre valores e prazo de entrega.

✨ *LF DESENVOLVIMENTO*
_Sua ideia, nossa criação!_`;

  window.open(
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`,
    "_blank"
  );
});

const botaoOrcamento = document.getElementById("whatsapp-button");
if (botaoOrcamento) {
  botaoOrcamento.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent("🚀 *OLÁ! QUERO INICIAR UM PROJETO COM A LF DESENVOLVIMENTO*\n\nConheci o trabalho de vocês pelo site oficial e gostaria de receber atendimento para desenvolver uma solução digital.\n\n💡 *MINHA IDEIA*\nGostaria de conhecer os serviços disponíveis e entender qual solução melhor atende à minha necessidade.\n\n📋 Gostaria de receber informações sobre etapas, prazo de desenvolvimento e investimento.\n\n🤝 Podemos conversar sobre meu projeto?\n\n*LF DESENVOLVIMENTO*\n_Sua ideia, nossa criação!_")}`;
  botaoOrcamento.target = "_blank";
  botaoOrcamento.rel = "noopener noreferrer";
}

const botaoFlutuante = document.querySelector(".whatsapp-float");

if (botaoFlutuante) {
  const mensagemFlutuante = "\u{1F44B} *OLÁ, LF DESENVOLVIMENTO!*\n\nEncontrei vocês pelo site e gostaria de conhecer melhor os serviços oferecidos.\n\n\u{1F4A1} Tenho uma ideia ou projeto e quero transformá-lo em uma solução digital profissional.\n\n\u{1F3AF} Gostaria de conversar sobre as possibilidades e conhecer as soluções disponíveis.\n\n\u{1F4B0} Também quero receber informações sobre valores e prazos de entrega.\n\n\u{1F91D} Podemos iniciar uma conversa?\n\n\u{1F4BB} *LF DESENVOLVIMENTO*\n_Sua ideia, nossa criação!_";
  botaoFlutuante.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagemFlutuante)}`;
  botaoFlutuante.target = "_blank";
  botaoFlutuante.rel = "noopener noreferrer";
}

// CLIQUE EM QUALQUER PARTE DOS PROJETOS
document.querySelectorAll('.projetos-destaque .projeto-card').forEach(card => {
  function abrirWhatsApp() {
    const link = card.querySelector('.projeto-info a');
    if (link) window.open(link.href, '_blank', 'noopener');
  }

  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    abrirWhatsApp();
  });

  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      abrirWhatsApp();
    }
  });
});


// AVALIACOES DOS CLIENTES
const formularioAvaliacao = document.getElementById("formulario-avaliacao");

if (formularioAvaliacao) {
  formularioAvaliacao.addEventListener("submit", event => {
    event.preventDefault();

    const dados = new FormData(formularioAvaliacao);
    const nome = String(dados.get("nome") || "").trim();
    const estrelas = dados.get("estrelas");
    const comentario = String(dados.get("comentario") || "").trim();

    if (!nome || !estrelas || !comentario) return;

    const mensagem = `⭐ NOVA AVALIAÇÃO - LF DESENVOLVIMENTO

Cliente: ${nome}
Nota: ${estrelas}/5 estrelas

Comentário:
${comentario}

Recebida pelo formulário do site.`;

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`,
      "_blank",
      "noopener"
    );

    formularioAvaliacao.hidden = true;
    document.getElementById("avaliacao-confirmacao").hidden = false;
  });
}
