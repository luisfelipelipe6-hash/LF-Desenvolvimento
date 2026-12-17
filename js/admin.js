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
        <h1>PAINEL ADMINISTRATIVO</h1>
        <p id="adm-identidade" class="adm-muted"></p>
        <button id="adm-sair" class="adm-danger">SAIR</button>
        <button id="adm-fechar-painel">FECHAR PAINEL</button>
        <div class="adm-tabs">
          <button data-aba="orcamentos">Orçamentos</button>
          <button data-aba="avaliacoes">Avaliações</button>
          <button data-aba="servicos">Serviços</button>
          <button data-aba="conteudos">Conteúdos</button>
          <button data-aba="visitantes">Visitantes</button>
        </div>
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
    }
  });

  $("adm-sair").addEventListener("click", () => auth.signOut());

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
})();
