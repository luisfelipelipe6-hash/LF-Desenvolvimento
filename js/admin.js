(() => {
  const EMAIL_ADMIN = "luisfelipelipe6@gmail.com";
  const db = window.db;
  const auth = window.auth;

  const estilo = document.createElement("style");
  estilo.textContent = `
    #lf-admin-open {
      display:block;width:100%;margin:0;padding:13px 16px;
      border:0;border-radius:0;background:transparent;
      color:inherit;font:inherit;text-align:left;font-weight:800;
      cursor:pointer;
    }

    #lf-admin {
      position:fixed;inset:0;z-index:99999;
      background:radial-gradient(ellipse at top,#020817 0%,#020817 48%,#010611 100%);
      color:#f5f8ff;display:none;
      overflow-y:auto;overflow-x:hidden;
      padding:clamp(12px,3vw,28px);
      font-family:Arial,sans-serif;
    }

    #lf-admin * {box-sizing:border-box;min-width:0;}

    #lf-admin .adm-wrap {
      width:100%;max-width:1150px;
      margin:clamp(12px,4vh,40px) auto;
    }

    #lf-admin h1 {
      font-size:clamp(25px,5vw,42px);
      line-height:1.15;overflow-wrap:anywhere;
      color:#078cff;margin:0 0 18px;
      letter-spacing:1px;
    }

    #lf-admin h2 {
      font-size:clamp(21px,4vw,30px);
      line-height:1.2;overflow-wrap:anywhere;
      color:#00bfff;margin:12px 0 18px;
    }

    #lf-admin p {line-height:1.6;overflow-wrap:anywhere;}
    #lf-admin .adm-muted {color:#9fb5d1;}

    #lf-admin .adm-sec {
      background:linear-gradient(145deg,#061a37,#020b1c);
      border:1px solid #123d70;
      border-radius:18px;
      padding:clamp(16px,3vw,28px);
      margin:16px 0;
      box-shadow:0 15px 40px #0008;
    }

    #lf-admin .adm-login {
      width:100%;max-width:480px;
      margin:clamp(20px,10vh,100px) auto;
    }

    #lf-admin input,
    #lf-admin textarea,
    #lf-admin select {
      display:block;width:100%;max-width:100%;
      padding:14px;margin:8px 0 18px;
      background:#020b1b;color:#fff;
      border:1px solid #2361a5;border-radius:10px;
      font:inherit;font-size:16px;
    }

    #lf-admin input:focus,
    #lf-admin textarea:focus,
    #lf-admin select:focus {
      outline:2px solid #00bfff;
      border-color:#078cff;
    }

    #lf-admin .adm-senha-container {
      display:flex;align-items:center;gap:8px;width:100%;
    }

    #lf-admin .adm-senha-container input {
      flex:1;width:100%;min-width:0;margin:8px 0 18px;
    }

    #lf-admin #adm-ver-senha {
      display:flex;align-items:center;justify-content:center;
      flex:0 0 52px;width:52px;min-width:52px;height:48px;
      padding:0;margin:8px 0 18px;
      background:#0b1e3a;border:1px solid #00bfff;
      color:#dceaff;font-size:22px;
    }

    #lf-admin button {
      min-height:44px;padding:12px 18px;
      margin:5px 5px 5px 0;
      border:1px solid #087bff;border-radius:10px;
      background:linear-gradient(135deg,#087bff,#0754ed);
      color:#ffffff;font-size:14px;font-weight:800;
      cursor:pointer;transition:all .2s ease;
    }

    #lf-admin button:hover {
      filter:brightness(1.12);
      box-shadow:0 5px 18px #087bff30;
      transform:translateY(-1px);
    }

    #lf-admin button:active {transform:scale(.98);}
    #lf-admin .adm-danger {
      background:linear-gradient(135deg,#0754ed,#063a83);
      border-color:#00bfff;color:#fff;
    }

    #lf-admin .adm-tabs {
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
      gap:12px;margin:24px 0;
    }

    #lf-admin .adm-tabs button {
      width:100%;min-height:58px;margin:0;
      background:linear-gradient(145deg,#102a4a,#061329);
      border:1px solid #1266b6;color:#dceaff;
      letter-spacing:.3px;
    }

    #lf-admin .adm-tabs button:hover {
      background:linear-gradient(145deg,#0b2a50,#061329);
      border-color:#078cff;color:#fff;
    }

    #lf-admin .adm-item {
      padding:18px 14px;
      margin:12px 0;
      background:#07172d;
      border:1px solid #174574;
      border-radius:12px;
      overflow-wrap:anywhere;
    }

    #lf-admin .adm-item b {color:#00bfff;}
    #lf-admin hr {border:0;border-top:1px solid #123d70;margin:22px 0;}
    #lf-admin [hidden] {display:none!important;}
    #lf-admin #adm-erro {color:#ff8585;overflow-wrap:anywhere;}

    #lf-admin #adm-dashboard > h1 {
      padding-bottom:18px;
      border-bottom:1px solid #123d70;
    }

    @media(max-width:600px) {
      #lf-admin {padding:10px;}
      #lf-admin .adm-wrap {margin:10px auto;}
      #lf-admin .adm-sec {padding:17px 14px;border-radius:14px;}
      #lf-admin .adm-login {margin:7vh auto;}
      #lf-admin .adm-tabs {grid-template-columns:repeat(2,minmax(0,1fr));}
      #lf-admin .adm-tabs button {font-size:12px;padding:11px 5px;}
      #lf-admin button {max-width:100%;}
    }


    /* LF ADM - REFORMA PROFISSIONAL */
    #lf-admin .adm-wrap {
      max-width:1500px;
      width:100%;
      margin:12px auto 50px;
    }

    #lf-admin #adm-dashboard {
      width:100%;
      padding:clamp(8px,2vw,28px);
    }

    #lf-admin #adm-dashboard > h1 {
      font-size:clamp(28px,4vw,44px);
      border:0;
      padding:12px 0 4px;
      margin-bottom:4px;
    }

    #lf-admin #adm-identidade {
      margin-bottom:22px;
      color:#8dcaff;
    }

    #lf-admin .adm-tabs {
      display:grid;
      grid-template-columns:repeat(5,minmax(0,1fr));
      gap:8px;
      padding:10px 0 18px;
      margin:12px 0 20px;
      border-bottom:1px solid #123d70;
    }

    #lf-admin .adm-tabs button {
      min-height:54px;
      border-radius:9px;
      background:#102744;
      border:1px solid #1266b6;
      font-size:13px;
      transition:.2s;
    }

    #lf-admin .adm-tabs button:hover {
      background:#123b68;
      transform:translateY(-2px);
    }

    #lf-admin #adm-conteudo.adm-sec {
      padding:clamp(12px,2vw,26px);
      margin:0;
      border:0;
      border-top:1px solid #123d70;
      border-radius:0;
      background:transparent;
      box-shadow:none;
    }

    #lf-admin #adm-conteudo h2 {
      font-size:clamp(23px,3vw,32px);
      margin:8px 0 24px;
    }

    #lf-admin .adm-item {
      display:block;
      padding:20px;
      margin:0;
      border:0;
      border-bottom:1px solid #174574;
      border-radius:0;
      background:linear-gradient(90deg,#102744,#020b1c);
      transition:background .2s;
    }

    #lf-admin .adm-item:hover {
      background:#102a4a;
    }

    #lf-admin .adm-item b {
      font-size:16px;
    }

    #lf-admin #adm-dashboard > button {
      min-width:130px;
    }

    #lf-admin {
      scroll-behavior:smooth;
      overscroll-behavior:contain;
    }

    #lf-admin .adm-sec,
    #lf-admin .adm-item {
      overflow-wrap:anywhere;
    }

    @media(min-width:1000px) {
      #lf-admin #adm-conteudo {
        min-height:65vh;
      }
      #lf-admin .adm-item {
        padding:22px 26px;
      }
    }

    @media(max-width:700px) {
      #lf-admin #adm-dashboard {
        padding:4px;
      }
      #lf-admin .adm-tabs {
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:8px;
      }
      #lf-admin .adm-tabs button {
        min-height:50px;
      }
      #lf-admin .adm-item {
        padding:17px 10px;
      }
    }


    /* LF ADM PREMIUM */
    #lf-admin {background:radial-gradient(ellipse at 50% 0%,#0b2850 0%,#020b1c 48%,#010611 100%);}
    #lf-admin .adm-wrap {max-width:760px;margin:18px auto 36px;}
    #lf-admin #adm-dashboard {padding:clamp(12px,3vw,28px);}
    #lf-admin .lf-premium-header {text-align:center;padding:12px 8px 20px;}
    #lf-admin .lf-premium-brand {display:flex;align-items:center;justify-content:center;gap:12px;}
    #lf-admin .lf-premium-logo {font-size:36px;font-weight:900;color:#fff;text-shadow:0 0 18px #078cff;}
    #lf-admin .lf-premium-logo span {color:#078cff;}
    #lf-admin .lf-premium-brand h1 {font-size:27px;margin:0;color:#fff;letter-spacing:2px;}
    #lf-admin .lf-premium-brand small {font-size:9px;letter-spacing:3px;color:#8dbce9;}
    #lf-admin .lf-premium-line {height:1px;max-width:340px;margin:20px auto;background:linear-gradient(90deg,transparent,#087bff,transparent);}
    #lf-admin .lf-premium-subtitle {font-size:10px;letter-spacing:3px;color:#75a9dc;}
    #lf-admin .lf-premium-user {display:flex;align-items:center;gap:14px;padding:17px;border:1px solid #17589a;border-radius:17px;background:linear-gradient(120deg,#0b2443,#06152b);box-shadow:0 8px 25px #0005;}
    #lf-admin .lf-premium-avatar {width:48px;height:48px;display:grid;place-items:center;border-radius:14px;background:#0b3970;color:#70caff;font-size:25px;}
    #lf-admin .lf-premium-user-info {display:flex;flex-direction:column;gap:4px;min-width:0;}
    #lf-admin .lf-premium-user-info strong {font-size:12px;letter-spacing:1px;color:#fff;}
    #lf-admin .lf-premium-user-info span {font-size:12px;overflow-wrap:anywhere;}
    #lf-admin .lf-premium-user-info small {font-size:9px;letter-spacing:1px;color:#62e6a4;}
    #lf-admin .lf-premium-user-info i {display:inline-block;width:7px;height:7px;border-radius:50%;background:#36df91;box-shadow:0 0 9px #36df91;}
    #lf-admin .lf-premium-actions {display:flex;gap:10px;margin:13px 0 28px;}
    #lf-admin .lf-premium-actions button {flex:1;margin:0;border-radius:11px;font-size:12px;}
    #lf-admin .lf-premium-section-title {font-size:12px!important;letter-spacing:2px;color:#8fcaff!important;margin:24px 0 13px!important;}
    #lf-admin .adm-tabs {grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin:0 0 25px;padding:0;border:0;}
    #lf-admin .adm-tabs button {position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;text-align:left;gap:6px;min-height:112px;padding:15px;border-radius:15px;background:linear-gradient(145deg,#0c2b50,#06152b);border:1px solid #17589a;box-shadow:0 7px 20px #0004;}
    #lf-admin .adm-tabs button span {font-size:23px;color:#42baff;}
    #lf-admin .adm-tabs button strong {font-size:14px;color:#fff;}
    #lf-admin .adm-tabs button small {font-size:10px;font-weight:400;color:#91aac7;}
    #lf-admin .adm-tabs button b {position:absolute;right:14px;top:42%;font-size:24px;color:#42baff;}
    #lf-admin .adm-tabs button:hover {border-color:#00bfff;background:linear-gradient(145deg,#123d6c,#071a33);box-shadow:0 0 18px #087bff30;}
    #lf-admin .lf-premium-summary {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}
    #lf-admin .lf-premium-summary div {display:flex;flex-direction:column;gap:6px;padding:15px;border:1px solid #174d82;border-radius:13px;background:linear-gradient(145deg,#0b2443,#061329);}
    #lf-admin .lf-premium-summary span {font-size:19px;color:#42baff;}
    #lf-admin .lf-premium-summary strong {font-size:25px;color:#fff;}
    #lf-admin .lf-premium-summary small {font-size:9px;letter-spacing:1px;color:#91aac7;}
    #lf-admin .lf-premium-footer {text-align:center;margin:28px 0 8px;color:#fff;font-size:17px;font-weight:900;letter-spacing:2px;}
    #lf-admin .lf-premium-footer span {color:#168fff;}
    #lf-admin .lf-premium-footer small {display:block;margin-top:7px;font-size:8px;font-weight:500;letter-spacing:2px;color:#7898bd;}
    @media(max-width:380px) {
      #lf-admin .adm-tabs button {min-height:105px;padding:12px;}
      #lf-admin .adm-tabs button strong {font-size:12px;}
      #lf-admin .lf-premium-actions button {font-size:10px;padding:10px 6px;}
    }

  `;
  document.head.appendChild(estilo);

  const botao = document.querySelector("#lf-admin-open");
  if (!botao) {
    console.error("Botão ADM não encontrado no HTML.");
  }

  const painel = document.createElement("div");
  painel.id = "lf-admin";
  painel.innerHTML = `
    <div class="adm-wrap">
      <div id="adm-login" class="adm-login adm-sec">
        <h1>LF Desenvolvimento</h1>
        <h2>Acesso administrativo</h2>
        <p class="adm-muted">Entre com seu e-mail e senha de administrador.</p>
        <form id="adm-login-form">
          <label>E-mail</label>
          <input id="adm-email" type="email" autocomplete="username" required>
          <label>Senha</label>
          <div class="adm-senha-container">
            <input id="adm-senha" type="password" autocomplete="current-password" required>
            <button type="button" id="adm-ver-senha" aria-label="Mostrar senha" aria-pressed="false">👁️</button>
          </div>
          <button type="submit">ENTRAR NO PAINEL</button>
          <button type="button" id="adm-fechar" class="adm-danger">FECHAR</button>
        </form>
        <p id="adm-erro" role="alert"></p>
      </div>
      <div id="adm-dashboard" hidden>
        <header class="lf-premium-header">
          <div class="lf-premium-brand">
            <div class="lf-premium-logo">LF<span>.</span></div>
            <div><h1>LF ADM</h1><small>PAINEL DE CONTROLE</small></div>
          </div>
          <div class="lf-premium-line"></div>
          <p class="lf-premium-subtitle">GERENCIE SEU NEGÓCIO DIGITAL</p>
        </header>
        <section class="lf-premium-user">
          <div class="lf-premium-avatar">♙</div>
          <div class="lf-premium-user-info">
            <strong>ADMINISTRADOR</strong>
            <span id="adm-identidade" class="adm-muted"></span>
            <small><i></i> CONECTADO AO SISTEMA</small>
          </div>
        </section>
        <div class="lf-premium-actions">
          <button id="adm-sair" class="adm-danger">↪ Sair</button>
          <button id="adm-fechar-painel">× Fechar painel</button>
        </div>
        <h2 class="lf-premium-section-title">GERENCIAMENTO</h2>
        <div class="adm-tabs">
          <button data-aba="orcamentos"><span>▣</span><strong>Orçamentos</strong><small>Solicitações recebidas</small><b>›</b></button>
          <button data-aba="avaliacoes"><span>☆</span><strong>Avaliações</strong><small>Opiniões dos clientes</small><b>›</b></button>
          <button data-aba="servicos"><span>⚙</span><strong>Serviços</strong><small>Gerenciar serviços</small><b>›</b></button>
          <button data-aba="conteudos"><span>▤</span><strong>Conteúdos</strong><small>Editar conteúdo do site</small><b>›</b></button>
          <button data-aba="visitantes"><span>♧</span><strong>Visitantes</strong><small>Acessos ao seu site</small><b>›</b></button>
        </div>
        <h2 class="lf-premium-section-title">RESUMO DO PAINEL</h2>
        <section class="lf-premium-summary">
          <div><span>▣</span><strong id="lf-resumo-orcamentos">—</strong><small>ORÇAMENTOS</small></div>
          <div><span>☆</span><strong id="lf-resumo-avaliacoes">—</strong><small>AVALIAÇÕES</small></div>
          <div><span>⚙</span><strong id="lf-resumo-servicos">—</strong><small>SERVIÇOS</small></div>
          <div><span>♧</span><strong id="lf-resumo-visitantes">—</strong><small>VISITANTES</small></div>
        </section>
        <div class="lf-premium-footer">LF <span>DESENVOLVIMENTO</span><small>TECNOLOGIA • CRIATIVIDADE • INOVAÇÃO</small></div>
        <div id="adm-conteudo" class="adm-sec">Selecione uma área.</div>
      </div>
    </div>`;

  // LF_CORRECAO_ADM_OLHO_DUPLICADO
  (() => {
    const corrigirAdm = () => {
      const botoes = document.querySelectorAll("#lf-admin-open");
      botoes.forEach((b, i) => {
        if (i > 0) b.remove();
      });

      const estilo = document.getElementById("lf-correcao-adm-estilo");
      if (!estilo) {
        const css = document.createElement("style");
        css.id = "lf-correcao-adm-estilo";
        css.textContent = `
          #lf-admin .adm-senha-container {
            display:flex!important; align-items:center!important;
            gap:8px!important; width:100%!important;
          }
          #lf-admin .adm-senha-container input {
            flex:1 1 auto!important; min-width:0!important;
          }
          #lf-admin #adm-ver-senha {
            display:flex!important; visibility:visible!important;
            opacity:1!important; flex:0 0 52px!important;
            width:52px!important; min-width:52px!important;
            height:48px!important; padding:0!important;
            margin:8px 0 18px!important; position:relative!important;
            z-index:20!important; color:white!important;
            background:#0b1e3a!important; border:1px solid #00bfff!important;
            font-size:22px!important; align-items:center!important;
            justify-content:center!important;
          }`;
        document.head.appendChild(css);
      }
    };

    corrigirAdm();
    document.addEventListener("click", e => {
      if (e.target && e.target.closest("#adm-ver-senha")) {
        const campo = document.getElementById("adm-senha");
        const olho = document.getElementById("adm-ver-senha");
        if (!campo || !olho) return;
        const mostrar = campo.type === "password";
        campo.type = mostrar ? "text" : "password";
        olho.textContent = mostrar ? "🙈" : "👁️";
        olho.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
        olho.setAttribute("aria-pressed", String(mostrar));
      }
    });

    new MutationObserver(corrigirAdm).observe(document.documentElement, {
      childList:true, subtree:true
    });
  })();

  document.body.appendChild(painel);

  const $ = id => document.getElementById(id);

  $("adm-ver-senha").addEventListener("click", () => {
    const campo = $("adm-senha");
    const mostrar = campo.type === "password";

    campo.type = mostrar ? "text" : "password";
    $("adm-ver-senha").textContent = mostrar ? "🙈" : "👁️";
    $("adm-ver-senha").setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
    $("adm-ver-senha").setAttribute("aria-pressed", String(mostrar));
  });

  // O botão ADM permanece disponível mesmo se o Firebase falhar.
  if (!db || !auth) {
    botao.addEventListener("click", () => {
      painel.style.display = "block";
      document.body.style.overflow = "hidden";
      $("adm-erro").textContent =
        "Serviço de autenticação indisponível. Conecte-se à internet para validar o acesso.";
    });
    $("adm-fechar").addEventListener("click", () => {
      painel.style.display = "none";
      document.body.style.overflow = "";
    });
    console.error("Firebase ou Authentication não foi carregado.");
    return;
  }

  // Mantém dados do Firestore disponíveis no aparelho para uso offline.
  const persistencia = db.enablePersistence({ synchronizeTabs: true })
    .catch(erro => {
      console.warn("Persistência offline não disponível:", erro.code || erro);
    });
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])
  );

  function abrir() {
    painel.style.display = "block";
    document.body.style.overflow = "hidden";
  }
  function fechar() {
    painel.style.display = "none";
    document.body.style.overflow = "";
  }

  botao.addEventListener("click", abrir);
  $("adm-fechar").addEventListener("click", fechar);
  $("adm-fechar-painel").addEventListener("click", fechar);


  $("adm-login-form").addEventListener("submit", async e => {
    e.preventDefault();
    $("adm-erro").textContent = "Verificando acesso...";
    const email = $("adm-email").value.trim().toLowerCase();
    const senha = $("adm-senha").value;
    if (email !== EMAIL_ADMIN) {
      $("adm-erro").textContent = "Acesso permitido somente ao administrador.";
      return;
    }
    try {
      await auth.signInWithEmailAndPassword(email, senha);
    } catch (erro) {
      console.error(erro);
      $("adm-erro").textContent = "E-mail ou senha incorretos.";
    }
  });

  auth.onAuthStateChanged(user => {
    const autorizado = !!user && user.email?.toLowerCase() === EMAIL_ADMIN;
    $("adm-login").hidden = autorizado;
    $("adm-dashboard").hidden = !autorizado;
    if (user && !autorizado) auth.signOut();
    if (autorizado) {
      $("adm-identidade").textContent = "Conectado como " + user.email;
      persistencia.then(() => carregarAba("orcamentos"));
      atualizarResumo();
    }
  });

  $("adm-sair").addEventListener("click", () => auth.signOut());


  async function atualizarResumo() {
    const colecoes = ["orcamentos", "avaliacoes", "servicos", "visitantes"];
    const ids = ["lf-resumo-orcamentos", "lf-resumo-avaliacoes", "lf-resumo-servicos", "lf-resumo-visitantes"];
    const resultados = await Promise.allSettled(
      colecoes.map(nome => db.collection(nome).get())
    );
    resultados.forEach((resultado, i) => {
      const elemento = $(ids[i]);
      if (elemento && resultado.status === "fulfilled") {
        elemento.textContent = resultado.value.size;
      }
    });
  }

  const nomes = {
    orcamentos: "Orçamentos recebidos",
    avaliacoes: "Avaliações dos clientes",
    servicos: "Gerenciar serviços",
    conteudos: "Gerenciar conteúdos",
    visitantes: "Visitantes do site"
  };

  document.querySelectorAll("[data-aba]").forEach(b => {
    b.addEventListener("click", () => carregarAba(b.dataset.aba));
  });

  async function carregarAba(aba) {
    const area = $("adm-conteudo");
    area.innerHTML = `<h2>${nomes[aba]}</h2><p class="adm-muted">Carregando...</p>`;
    try {
      if (aba === "orcamentos" || aba === "avaliacoes" || aba === "visitantes") {
        const snap = await db.collection(aba).get();
        if (snap.empty) {
          area.innerHTML = `<h2>${nomes[aba]}</h2><p>Nenhum registro encontrado.</p>`;
          return;
        }
        let html = `<h2>${nomes[aba]}</h2>`;
        snap.forEach(doc => {
          const d = doc.data();
          const data = d.data?.toDate ? d.data.toDate().toLocaleString("pt-BR") : "Data não informada";
          let detalhes = "";
          if (aba === "orcamentos") {
            detalhes = `<p><b>Telefone:</b> ${escapeHTML(d.telefone)}<br><b>E-mail:</b> ${escapeHTML(d.email)}<br><b>Serviço:</b> ${escapeHTML(d.servico)}<br><b>Dados:</b> ${escapeHTML(JSON.stringify(d.dados || {}))}</p>`;
          } else if (aba === "avaliacoes") {
            detalhes = `<p><b>Nota:</b> ${escapeHTML(d.estrelas)}/5<br>${escapeHTML(d.comentario)}</p><p>Status: ${escapeHTML(d.status)}</p>
              <button data-acao="aprovar" data-id="${doc.id}">APROVAR</button>
              <button data-acao="rejeitar" data-id="${doc.id}">REJEITAR</button>`;
          } else {
            detalhes = `<p>Origem: ${escapeHTML(d.origem || "Site")}</p>`;
          }
          html += `<div class="adm-item"><b>${escapeHTML(d.nome || "Visitante")}</b><p class="adm-muted">${escapeHTML(data)}</p>${detalhes}
            ${aba !== "visitantes" ? `<button class="adm-danger" data-acao="excluir" data-colecao="${aba}" data-id="${doc.id}">EXCLUIR</button>` : ""}</div>`;
        });
        area.innerHTML = html;
        return;
      }

      const colecao = aba;
      const snap = await db.collection(colecao).get();
      let html = `<h2>${nomes[aba]}</h2>
        <form id="adm-novo">
          <label>Nome / título</label><input name="titulo" required maxlength="120">
          <label>Descrição / conteúdo</label><textarea name="descricao" rows="4" required maxlength="3000"></textarea>
          <label>Link de imagem (opcional)</label><input name="imagem" type="url">
          <button type="submit">CADASTRAR</button>
        </form><hr>`;
      snap.forEach(doc => {
        const d = doc.data();
        html += `<div class="adm-item"><b>${escapeHTML(d.titulo || d.nome || "Sem título")}</b>
          <p>${escapeHTML(d.descricao || "")}</p>
          <small class="adm-muted">ID: ${escapeHTML(doc.id)}</small><br>
          <button class="adm-danger" data-acao="excluir" data-colecao="${colecao}" data-id="${doc.id}">EXCLUIR</button></div>`;
      });
      area.innerHTML = html;
      $("adm-novo").addEventListener("submit", async e => {
        e.preventDefault();
        const f = new FormData(e.target);
        try {
          await db.collection(colecao).add({
            titulo: String(f.get("titulo")).trim(),
            descricao: String(f.get("descricao")).trim(),
            imagem: String(f.get("imagem") || "").trim(),
            ativo: true,
            atualizadoEm: firebase.firestore.FieldValue.serverTimestamp()
          });
          carregarAba(aba);
        } catch (erro) {
          console.error(erro);
          alert("Não foi possível cadastrar. Confira as regras do Firestore.");
        }
      });
    } catch (erro) {
      console.error(erro);
      area.innerHTML = `<h2>${nomes[aba]}</h2><p>Não foi possível carregar. Verifique as regras de acesso do Firestore.</p>`;
    }
  }

  $("adm-conteudo").addEventListener("click", async e => {
    const b = e.target.closest("[data-acao]");
    if (!b) return;
    const { acao, id, colecao } = b.dataset;
    try {
      if (acao === "excluir") {
        if (!confirm("Deseja realmente excluir este registro?")) return;
        await db.collection(colecao).doc(id).delete();
        carregarAba(colecao);
      } else if (acao === "aprovar" || acao === "rejeitar") {
        await db.collection("avaliacoes").doc(id).update({
          status: acao === "aprovar" ? "aprovada" : "rejeitada"
        });
        carregarAba("avaliacoes");
      }
    } catch (erro) {
      console.error(erro);
      alert("A operação foi bloqueada pelas regras do Firestore.");
    }
  });

  // Registro simples de visita, sem coletar IP ou dados pessoais.
  try {
    const chave = "lf-visita-" + new Date().toISOString().slice(0, 10);
    if (!sessionStorage.getItem(chave)) {
      db.collection("visitantes").add({
        origem: "site",
        pagina: location.pathname,
        data: firebase.firestore.FieldValue.serverTimestamp()
      }).then(() => sessionStorage.setItem(chave, "1"))
        .catch(erro => console.warn("Registro de visitante aguardando permissão do Firestore.", erro));
    }
  } catch (e) {
    console.warn(e);
  }

// LF_PREMIUM_REFERENCE_V3
(() => {
  if (document.getElementById("lf-premium-v3")) return;
  const style = document.createElement("style");
  style.id = "lf-premium-v3";
  style.textContent = `
  #lf-admin{background:radial-gradient(ellipse at 50% 0%,#062451 0%,#020817 48%,#01040c 100%)!important;color:#f4f9ff!important}
  #lf-admin .adm-wrap{max-width:1100px!important;margin:auto!important;padding:24px!important}
  #lf-admin h1{font-size:clamp(30px,6vw,48px)!important;font-weight:900!important;letter-spacing:2px!important;color:#fff!important;text-align:center!important}
  #lf-admin h1:before{content:"LF ";color:#078bff}
  #lf-admin h1:after{content:"PAINEL DE CONTROLE";display:block;font-size:12px;letter-spacing:6px;color:#00caff;margin-top:8px}
  #lf-admin button{transition:.2s!important}
  #lf-admin button[data-aba]{background:linear-gradient(145deg,#082b56,#031329)!important;border:1px solid #078bff!important;border-radius:20px!important;min-height:112px!important;color:#fff!important;font-weight:800!important;letter-spacing:1px!important;box-shadow:0 0 15px #007bff30,inset 0 0 18px #008cff15!important}
  #lf-admin button[data-aba]:before{display:block;font-size:30px;margin-bottom:8px;color:#00caff}
  #lf-admin button[data-aba="orcamentos"]:before{content:"▤"}
  #lf-admin button[data-aba="avaliacoes"]:before{content:"☆"}
  #lf-admin button[data-aba="servicos"]:before{content:"⚙"}
  #lf-admin button[data-aba="conteudos"]:before{content:"▰"}
  #lf-admin button[data-aba="visitantes"]:before{content:"♟"}
  #lf-admin button[data-aba]:active{transform:scale(.97)}
  #lf-admin .adm-tabs{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}
  #lf-admin #adm-conteudo{margin-top:28px!important;padding:22px!important;border:1px solid #087bff80!important;border-radius:22px!important;background:#041329!important;box-shadow:0 0 24px #007bff20!important}
  #lf-admin #adm-conteudo h2{color:#48aaff!important;font-size:clamp(22px,4vw,32px)!important}
  #lf-admin .adm-item{background:#071d38!important;border:1px solid #087bff66!important;border-radius:14px!important;padding:16px!important;margin:12px 0!important}
  #lf-admin .adm-muted{color:#91b9df!important}
  #lf-premium-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:28px 0;padding:20px;border:1px solid #00bfff;border-radius:22px;background:linear-gradient(140deg,#061c3a,#020817);box-shadow:0 0 22px #008cff35}
  #lf-premium-summary h2{grid-column:1/-1;margin:0 0 6px;color:#fff;font-size:22px}
  #lf-premium-summary .lf-stat{padding:16px 8px;text-align:center;border:1px solid #087bff;border-radius:16px;background:linear-gradient(145deg,#082b56,#020817)}
  #lf-premium-summary .lf-number{display:block;font-size:34px;font-weight:900;color:#fff}
  #lf-premium-summary .lf-label{font-size:12px;font-weight:800;color:#00caff}
  @media(max-width:600px){#lf-admin .adm-wrap{padding:16px!important}#lf-admin .adm-tabs{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}#lf-admin button[data-aba]{min-height:94px!important;font-size:13px!important}#lf-premium-summary{grid-template-columns:repeat(2,minmax(0,1fr));padding:13px}#lf-premium-summary h2{font-size:19px}}
  `;
  document.head.appendChild(style);

  const decorar = () => {
    const root = document.querySelector("#lf-admin");
    if (!root) return;
    const content = root.querySelector("#adm-conteudo");
    if (content && !root.querySelector("#lf-premium-summary")) {
      content.insertAdjacentHTML("beforebegin", `
        <section id="lf-premium-summary">
          <h2>▥ RESUMO DO PAINEL</h2>
          <div class="lf-stat"><span class="lf-number" id="lf-v3-orc">00</span><span class="lf-label">ORÇAMENTOS</span></div>
          <div class="lf-stat"><span class="lf-number" id="lf-v3-ava">00</span><span class="lf-label">AVALIAÇÕES</span></div>
          <div class="lf-stat"><span class="lf-number" id="lf-v3-ser">00</span><span class="lf-label">SERVIÇOS</span></div>
          <div class="lf-stat"><span class="lf-number" id="lf-v3-vis">00</span><span class="lf-label">VISITANTES</span></div>
        </section>`);
    }
    const pairs = [
      ["lf-resumo-orcamentos","lf-v3-orc"],
      ["lf-resumo-avaliacoes","lf-v3-ava"],
      ["lf-resumo-servicos","lf-v3-ser"],
      ["lf-resumo-visitantes","lf-v3-vis"]
    ];
    pairs.forEach(([source,target]) => {
      const a = root.querySelector("#"+source);
      const b = root.querySelector("#"+target);
      if (a && b) { const valor = a.textContent.trim(); if (b.textContent !== valor) b.textContent = valor; }
    });
  };
  new MutationObserver(decorar).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  decorar();
})();

})();
