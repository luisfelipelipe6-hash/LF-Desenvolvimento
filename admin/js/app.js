const login = document.getElementById("login");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const telaOrcamentos = document.getElementById("telaOrcamentos");

const ADMIN_EMAIL = "luisfelipelipe6@gmail.com";

document.getElementById("togglePassword").addEventListener("click", () => {
  const field = document.getElementById("password");
  field.type = field.type === "password" ? "text" : "password";
});

function mostrarLogin() {
  dashboard.classList.add("hidden");
  telaOrcamentos.classList.add("hidden");
  login.classList.remove("hidden");
}

function mostrarPainel() {
  login.classList.add("hidden");
  telaOrcamentos.classList.add("hidden");
  dashboard.classList.remove("hidden");
}

function mostrarTelaOrcamentos() {
  dashboard.classList.add("hidden");
  login.classList.add("hidden");
  telaOrcamentos.classList.remove("hidden");
  carregarOrcamentos();
}

document.getElementById("abrirOrcamentos").addEventListener("click", mostrarTelaOrcamentos);
document.getElementById("voltarPainel").addEventListener("click", mostrarPainel);
document.getElementById("atualizarOrcamentos").addEventListener("click", carregarOrcamentos);

loginForm.addEventListener("submit", async event => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const senha = document.getElementById("password").value;
  const botao = loginForm.querySelector(".enter-button");

  if (email !== ADMIN_EMAIL) {
    alert("Acesso permitido somente ao administrador.");
    return;
  }

  botao.disabled = true;
  botao.textContent = "ENTRANDO...";

  try {
    await window.auth.signInWithEmailAndPassword(email, senha);
  } catch (error) {
    console.error(error);
    alert(
      error.code === "auth/invalid-credential"
        ? "E-mail ou senha incorretos."
        : "Não foi possível entrar. Verifique sua conexão e tente novamente."
    );
  } finally {
    botao.disabled = false;
    botao.textContent = "ENTRAR NO PAINEL";
  }
});

document.getElementById("logout").addEventListener("click", async () => {
  await window.auth.signOut();
});

function criarCampo(rotulo, valor) {
  const linha = document.createElement("div");
  linha.className = "orcamento-campo";

  const nome = document.createElement("strong");
  nome.textContent = rotulo;

  const texto = document.createElement("span");
  texto.textContent = valor === undefined || valor === null || valor === ""
    ? "Não informado"
    : String(valor);

  linha.append(nome, texto);
  return linha;
}

function formatarData(valor) {
  if (!valor) return "Data não informada";

  try {
    const data = typeof valor.toDate === "function"
      ? valor.toDate()
      : new Date(valor);

    return isNaN(data.getTime())
      ? "Data não informada"
      : data.toLocaleString("pt-BR");
  } catch {
    return "Data não informada";
  }
}

async function carregarOrcamentos() {
  const lista = document.getElementById("listaOrcamentos");
  const mensagem = document.getElementById("mensagemOrcamentos");
  const total = document.getElementById("totalOrcamentos");

  lista.replaceChildren();
  mensagem.textContent = "Carregando orçamentos...";
  total.textContent = "…";

  try {
    const resultado = await window.db.collection("orcamentos").get();

    const documentos = resultado.docs.sort((a, b) => {
      const da = a.data().data;
      const db = b.data().data;
      const ta = da && da.toMillis ? da.toMillis() : 0;
      const tb = db && db.toMillis ? db.toMillis() : 0;
      return tb - ta;
    });

    total.textContent = documentos.length;
    const indicador = document.querySelector(".stat:nth-child(2) strong");
    if (indicador) indicador.textContent = documentos.length;

    if (documentos.length === 0) {
      mensagem.textContent = "Nenhum orçamento recebido até agora.";
      return;
    }

    mensagem.textContent = "Toque em um orçamento para consultar os detalhes.";

    documentos.forEach((documento, indice) => {
      const dados = documento.data();
      const extras = dados.dados || {};

      const cartao = document.createElement("article");
      cartao.className = "orcamento-card";

      const cabecalho = document.createElement("button");
      cabecalho.type = "button";
      cabecalho.className = "orcamento-cabecalho";

      const titulo = document.createElement("strong");
      titulo.textContent = dados.nome || extras.nome || "Cliente sem nome";

      const resumo = document.createElement("span");
      resumo.textContent = dados.servico || extras.servicoDesejado || "Serviço não informado";

      const seta = document.createElement("span");
      seta.textContent = "＋";

      cabecalho.append(titulo, resumo, seta);

      const detalhes = document.createElement("div");
      detalhes.className = "orcamento-detalhes hidden";

      detalhes.append(
        criarCampo("Nome", dados.nome || extras.nome),
        criarCampo("Telefone", dados.telefone || extras.telefone),
        criarCampo("E-mail", dados.email || extras.email),
        criarCampo("Serviço", dados.servico || extras.servicoDesejado),
        criarCampo("Investimento", extras.investimento),
        criarCampo("Prazo", extras.prazo),
        criarCampo("Data do pedido", formatarData(dados.data)),
        criarCampo("Status", dados.status)
      );

      const numero = document.createElement("small");
      numero.className = "orcamento-numero";
      numero.textContent = "Solicitação " + (indice + 1);

      detalhes.append(numero);

      cabecalho.addEventListener("click", () => {
        detalhes.classList.toggle("hidden");
        seta.textContent = detalhes.classList.contains("hidden") ? "＋" : "−";
      });

      cartao.append(cabecalho, detalhes);
      lista.append(cartao);
    });
  } catch (error) {
    console.error("Erro ao carregar orçamentos:", error);
    total.textContent = "!";
    mensagem.textContent = "Não foi possível carregar. Confira sua conexão e as regras do Firestore.";
  }
}





let lfDonutChart = null;
let lfLineChart = null;

function dataDoRegistro(doc) {
  const campos = [
    "data", "createdAt", "created_at",
    "dataCriacao", "timestamp", "date"
  ];

  for (const campo of campos) {
    let valor = doc[campo];
    if (!valor) continue;

    if (typeof valor.toDate === "function") {
      valor = valor.toDate();
    } else if (typeof valor === "object" && valor.seconds) {
      valor = new Date(valor.seconds * 1000);
    } else if (typeof valor === "string") {
      const br = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
      if (br) valor = new Date(+br[3], +br[2] - 1, +br[1]);
      else valor = new Date(valor);
    } else if (typeof valor === "number") {
      valor = new Date(valor);
    }

    if (valor instanceof Date && !isNaN(valor.getTime())) {
      return valor;
    }
  }
  return null;
}

async function atualizarIndicadores() {
  const colecoes = ["avaliacoes", "orcamentos", "servicos", "visitantes"];
  const nomes = ["Avaliações", "Orçamentos", "Serviços", "Visitantes"];
  const cores = ["#078cff", "#00c8ff", "#8175ff", "#20d6b5"];
  const indicadores = document.querySelectorAll(".stat strong");

  const resultados = await Promise.allSettled(
    colecoes.map(nome => window.db.collection(nome).get())
  );

  const valores = resultados.map(resultado =>
    resultado.status === "fulfilled" ? resultado.value.size : 0
  );

  resultados.forEach((resultado, indice) => {
    if (indicadores[indice]) {
      indicadores[indice].textContent =
        resultado.status === "fulfilled" ? resultado.value.size : "—";
    }

    if (resultado.status === "rejected") {
      console.warn("Erro ao contar " + colecoes[indice], resultado.reason);
    }
  });

  if (typeof Chart === "undefined") {
    console.warn("Chart.js não foi carregado.");
    return;
  }

  // DISTRIBUIÇÃO POR CATEGORIA
  const donut = document.getElementById("lfDonutChart");

  if (donut) {
    if (!lfDonutChart) {
      lfDonutChart = new Chart(donut, {
        type: "doughnut",
        data: {
          labels: nomes,
          datasets: [{
            data: valores,
            backgroundColor: cores,
            borderColor: "#07172d",
            borderWidth: 4,
            hoverOffset: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "68%",
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                color: "#dceeff",
                padding: 15,
                usePointStyle: true,
                pointStyle: "circle"
              }
            }
          }
        }
      });
    } else {
      lfDonutChart.data.datasets[0].data = valores;
      lfDonutChart.update();
    }
  }

  // EVOLUÇÃO DOS ÚLTIMOS 30 DIAS
  const linha = document.getElementById("lfLineChart");

  if (linha) {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const primeiroDia = new Date(hoje);
    primeiroDia.setDate(primeiroDia.getDate() - 29);

    const labels = [];
    const contagem = new Array(30).fill(0);

    for (let i = 0; i < 30; i++) {
      const dia = new Date(primeiroDia);
      dia.setDate(primeiroDia.getDate() + i);
      labels.push(dia.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit"
      }));
    }

    resultados.forEach(resultado => {
      if (resultado.status !== "fulfilled") return;

      resultado.value.forEach(documento => {
        const data = dataDoRegistro(documento.data());
        if (!data) return;

        data.setHours(0, 0, 0, 0);
        const indice = Math.round(
          (data.getTime() - primeiroDia.getTime()) / 86400000
        );

        if (indice >= 0 && indice < 30) {
          contagem[indice]++;
        }
      });
    });

    if (!lfLineChart) {
      lfLineChart = new Chart(linha, {
        type: "line",
        data: {
          labels,
          datasets: [{
            label: "Registros",
            data: contagem,
            borderColor: "#08a9ff",
            backgroundColor: "rgba(0,153,255,.16)",
            pointBackgroundColor: "#00c8ff",
            pointBorderColor: "#07172d",
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 7,
            borderWidth: 3,
            tension: .38,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: {
            intersect: false,
            mode: "index"
          },
          plugins: {
            legend: { display: false }
          },
          scales: {
            x: {
              ticks: {
                color: "#a9c5e5",
                maxTicksLimit: 6
              },
              grid: {
                color: "rgba(150,190,230,.10)"
              }
            },
            y: {
              beginAtZero: true,
              ticks: {
                color: "#a9c5e5",
                precision: 0
              },
              grid: {
                color: "rgba(150,190,230,.10)"
              }
            }
          }
        }
      });
    } else {
      lfLineChart.data.labels = labels;
      lfLineChart.data.datasets[0].data = contagem;
      lfLineChart.update();
    }
  }
}

// NAVEGAÇÃO DOS MÓDULOS LF ADM
function abrirModuloLF(titulo, colecao) {
  document.getElementById("login").classList.add("hidden");
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("telaOrcamentos").classList.add("hidden");

  let tela = document.getElementById("telaModuloLF");

  if (!tela) {
    tela = document.createElement("section");
    tela.id = "telaModuloLF";
    tela.className = "screen dashboard-screen";
    document.body.appendChild(tela);
  }

  tela.classList.remove("hidden");
  tela.innerHTML = `
    <header>
      <div class="brand">
        <h2>LF <span>ADM</span></h2>
        <small>GERENCIAMENTO DO SISTEMA</small>
      </div>
      <button type="button" id="voltarModuloLF" class="voltar-button">VOLTAR</button>
    </header>
    <main>
      <div class="blue-line"></div>
      <div class="eyebrow">● ÁREA ADMINISTRATIVA</div>
      <h1>${titulo}</h1>
      <p class="intro">Informações armazenadas no Firebase.</p>
      <button type="button" id="atualizarModuloLF" class="atualizar-button">ATUALIZAR LISTA</button>
      <p id="mensagemModuloLF">Carregando...</p>
      <div id="listaModuloLF"></div>
    </main>`;

  document.getElementById("voltarModuloLF").addEventListener("click", () => {
    tela.classList.add("hidden");
    mostrarPainel();
  });

  document.getElementById("atualizarModuloLF").addEventListener("click", () => {
    carregarModuloLF(colecao);
  });

  carregarModuloLF(colecao);
}

async function carregarModuloLF(colecao) {
  const lista = document.getElementById("listaModuloLF");
  const mensagem = document.getElementById("mensagemModuloLF");
  if (!lista || !mensagem) return;

  lista.replaceChildren();
  mensagem.textContent = "Carregando informações...";

  try {
    const resultado = await window.db.collection(colecao).get();

    if (resultado.empty) {
      mensagem.textContent = "Nenhum registro encontrado nesta coleção.";
      return;
    }

    mensagem.textContent = resultado.size + " registro(s) encontrado(s).";

    resultado.forEach(doc => {
      const cartao = document.createElement("article");
      cartao.className = "orcamento-card";

      const titulo = document.createElement("h3");
      titulo.textContent = doc.data().nome || doc.data().titulo || "Registro";

      const detalhes = document.createElement("div");
      detalhes.className = "orcamento-detalhes";

      Object.entries(doc.data()).forEach(([chave, valor]) => {
        const campo = document.createElement("div");
        campo.className = "orcamento-campo";

        const nome = document.createElement("strong");
        nome.textContent = chave;

        const texto = document.createElement("span");
        if (valor && typeof valor.toDate === "function") {
          texto.textContent = valor.toDate().toLocaleString("pt-BR");
        } else if (valor && typeof valor === "object") {
          texto.textContent = JSON.stringify(valor);
        } else {
          texto.textContent = String(valor ?? "Não informado");
        }

        campo.append(nome, texto);
        detalhes.appendChild(campo);
      });

      cartao.append(titulo, detalhes);
      lista.appendChild(cartao);
    });
  } catch (erro) {
    console.error("Erro no módulo " + colecao, erro);
    mensagem.textContent = "Não foi possível carregar. Verifique a coleção e as regras do Firestore.";
  }
}

// Conecta os três botões que ainda não tinham ação.
const botoesModuloLF = document.querySelectorAll("#dashboard .menu-item");

if (botoesModuloLF[0]) {
  botoesModuloLF[0].addEventListener("click", () =>
    abrirModuloLF("Avaliações", "avaliacoes")
  );
}

if (botoesModuloLF[2]) {
  botoesModuloLF[2].addEventListener("click", () =>
    abrirModuloLF("Serviços", "servicos")
  );
}

if (botoesModuloLF[3]) {
  botoesModuloLF[3].addEventListener("click", () =>
    abrirModuloLF("Conteúdos do site", "conteudos")
  );
}


window.auth.onAuthStateChanged(user => {
  if (user && user.email && user.email.toLowerCase() === ADMIN_EMAIL) {
    mostrarPainel();
    atualizarIndicadores();
  } else {
    if (user) window.auth.signOut();
    mostrarLogin();
  }
});




document.addEventListener("click", function(e) {
  const linha = e.target.closest(".lf-chart-row[data-colecao]");
  if (!linha) return;

  const colecao = linha.dataset.colecao;
  if (colecao === "orcamentos") {
    mostrarTelaOrcamentos();
    return;
  }

  const nomes = {
    avaliacoes: "Avaliações",
    servicos: "Serviços",
    visitantes: "Visitantes"
  };

  abrirModuloLF(nomes[colecao] || colecao, colecao);
});
