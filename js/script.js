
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
  ],
  "Orçamento geral": [
    ["Qual serviço você procura?", "servicoDesejado"],
    ["Conte um pouco sobre sua ideia ou projeto", "descricaoProjeto", "textarea"],
    ["Qual prazo você tem em mente?", "prazo"],
    ["Qual investimento pretende fazer?", "investimento"]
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

document.getElementById("formulario-servico").addEventListener("submit", async e => {
  e.preventDefault();
  const janelaWhatsApp = window.open("about:blank", "_blank");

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

  try {
    if (!window.db) throw new Error("Firebase Firestore não está disponível.");

    const registro = Object.fromEntries(dados);

    await window.db.collection("orcamentos").add({
      nome: String(registro.nome || "").trim(),
      telefone: String(registro.telefone || "").trim(),
      email: String(registro.email || "").trim(),
      servico: servico,
      dados: registro,
      data: firebase.firestore.FieldValue.serverTimestamp(),
      status: "novo",
      origem: "site"
    });

    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`;
    if (janelaWhatsApp) {
      janelaWhatsApp.location.href = url;
    } else {
      window.location.href = url;
    }
  } catch (erro) {
    if (janelaWhatsApp) janelaWhatsApp.close();
    console.error("Erro ao salvar orçamento:", erro);
    alert("Não foi possível registrar seu orçamento. Tente novamente.");
  }
});

const botaoOrcamento = document.getElementById("whatsapp-button");
const botaoFlutuante = document.querySelector(".whatsapp-float");

[botaoOrcamento, botaoFlutuante].forEach(botao => {
  if (botao) {
    botao.href = "#formulario-modal";
    botao.removeAttribute("target");
    botao.removeAttribute("rel");
    botao.addEventListener("click", e => {
      e.preventDefault();
      abrirFormulario("Orçamento geral");
    });
  }
});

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
  formularioAvaliacao.addEventListener("submit", async event => {
    event.preventDefault();
    const janelaWhatsApp = window.open("about:blank", "_blank");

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

    try {
      if (!window.db) throw new Error("Firebase Firestore não está disponível.");

      await window.db.collection("avaliacoes").add({
        nome: nome,
        estrelas: Number(estrelas),
        comentario: comentario,
        data: firebase.firestore.FieldValue.serverTimestamp(),
        status: "pendente",
        origem: "site"
      });

      const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`;
      if (janelaWhatsApp) {
        janelaWhatsApp.location.href = url;
      } else {
        window.location.href = url;
      }

      formularioAvaliacao.hidden = true;
      document.getElementById("avaliacao-confirmacao").hidden = false;
    } catch (erro) {
      if (janelaWhatsApp) janelaWhatsApp.close();
      console.error("Erro ao salvar avaliação:", erro);
      alert("Não foi possível enviar sua avaliação. Tente novamente.");
    }
  });
}
