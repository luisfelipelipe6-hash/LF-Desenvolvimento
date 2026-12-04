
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
    ["Será Android, iPhone ou ambos?", "plataforma"],
    ["Tem algum aplicativo como referência?", "referencia"]
  ]
};

function criarCampo(label, nome, tipo = "text") {
  const id = "campo-" + nome;
  const campo = tipo === "textarea"
    ? `<textarea id="${id}" name="${nome}"></textarea>`
    : `<input id="${id}" name="${nome}" type="${tipo}">`;
  return `<label for="${id}">${label}</label>${campo}`;
}

function abrirFormulario(servico) {
  titulo.textContent = servico;
  campos.innerHTML =
    criarCampo("Seu nome completo", "nome") +
    criarCampo("Seu WhatsApp", "telefone", "tel") +
    criarCampo("Seu e-mail (opcional)", "email", "email") +
    camposPorServico[servico].map(c => criarCampo(c[0], c[1], c[2])).join("") +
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

  const dados = Object.fromEntries(new FormData(e.target).entries());
  const servico = titulo.textContent;

  const nomes = {
    nome: "Nome",
    telefone: "WhatsApp",
    email: "E-mail",
    idade: "Idade",
    endereco: "Endereço",
    escolaridade: "Escolaridade",
    experiencia: "Experiência profissional",
    cursos: "Cursos e qualificações",
    cnh: "CNH",
    empresa: "Empresa ou projeto",
    profissao: "Profissão ou atividade",
    redes: "Redes sociais",
    cores: "Cores desejadas",
    detalhes: "Detalhes do cartão",
    tipo_site: "Tipo de site",
    funcoes: "Funcionalidades desejadas",
    prazo: "Prazo desejado",
    projeto: "Nome do projeto",
    finalidade: "Objetivo do projeto",
    plataforma: "Plataforma",
    referencia: "Referência",
    adicionais: "Informações adicionais"
  };

  const valor = (chave) => String(dados[chave] || "").trim();

  const secao = (tituloSecao, campos) => {
    const itens = campos
      .filter(chave => valor(chave))
      .map(chave => `• ${nomes[chave] || chave}: ${valor(chave)}`);

    return itens.length
      ? `━━━━━━━━━━━━━━━━━━\n${tituloSecao}\n\n${itens.join("\n")}\n`
      : "";
  };

  let mensagem = `🚀 *NOVA SOLICITAÇÃO DE ORÇAMENTO*

━━━━━━━━━━━━━━━━━━
💻 *LF DESENVOLVIMENTO*
Sua ideia, nossa criação!
━━━━━━━━━━━━━━━━━━

👤 *1. DADOS DO CLIENTE*

${secao("", ["nome", "telefone", "email"]).replace("\n\n", "")}
`;

  mensagem = `🚀 *NOVA SOLICITAÇÃO DE ORÇAMENTO*

━━━━━━━━━━━━━━━━━━
💻 *LF DESENVOLVIMENTO*
Sua ideia, nossa criação!
━━━━━━━━━━━━━━━━━━

${secao("👤 *1. DADOS DO CLIENTE*", ["nome", "telefone", "email"])}
${secao("📱 *2. SERVIÇO SOLICITADO*", [])}
• Serviço: ${servico}

${secao("🎯 *3. OBJETIVO E DETALHES DO PROJETO*", [
    "projeto", "empresa", "finalidade", "tipo_site", "profissao",
    "escolaridade", "idade", "endereco"
  ])}
${secao("⚙️ *4. FUNCIONALIDADES E INFORMAÇÕES*", [
    "funcoes", "detalhes", "experiencia", "cursos", "cnh",
    "redes", "cores"
  ])}
${secao("🌐 *5. PLATAFORMA E PRAZO*", ["plataforma", "prazo"])}
${secao("💡 *6. REFERÊNCIA*", ["referencia"])}
${secao("📝 *7. INFORMAÇÕES ADICIONAIS*", ["adicionais"])}
━━━━━━━━━━━━━━━━━━

📩 Solicitação recebida pelo site LF Desenvolvimento.

LF Desenvolvimento
Sua ideia, nossa criação! ✨`;

  mensagem = mensagem.replace(/\n{3,}/g, "\n\n");

  window.open(
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`,
    "_blank"
  );
});

const botaoOrcamento = document.getElementById("whatsapp-button");
if (botaoOrcamento) {
  botaoOrcamento.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Vim pelo site da LF Desenvolvimento e gostaria de solicitar um orçamento.")}`;
  botaoOrcamento.target = "_blank";
  botaoOrcamento.rel = "noopener noreferrer";
}

const botaoFlutuante = document.querySelector(".whatsapp-float");

if (botaoFlutuante) {
  botaoFlutuante.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Conheci a LF Desenvolvimento pelo site e gostaria de solicitar um orçamento.")}`;
  botaoFlutuante.target = "_blank";
  botaoFlutuante.rel = "noopener noreferrer";
}
