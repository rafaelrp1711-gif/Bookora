// BOOKORA - funcionalidades da biblioteca
// Os dados ficam salvos no navegador usando localStorage.

(() => {
  const CHAVE = "bookora_dados_v1";

  let dados = JSON.parse(localStorage.getItem(CHAVE)) || {
    livros: [],
    usuarios: [],
    emprestimos: []
  };

  function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(dados));
  }

  function criarElemento(tag, texto, classe) {
    const elemento = document.createElement(tag);
    if (texto !== undefined) elemento.textContent = texto;
    if (classe) elemento.className = classe;
    return elemento;
  }

  function mostrarMensagem(texto) {
    let aviso = document.getElementById("bookora-aviso");
    if (!aviso) {
      aviso = criarElemento("div", "", "bookora-aviso");
      aviso.id = "bookora-aviso";
      document.body.appendChild(aviso);
    }
    aviso.textContent = texto;
    aviso.style.display = "block";
    clearTimeout(window.bookoraTempoAviso);
    window.bookoraTempoAviso = setTimeout(() => {
      aviso.style.display = "none";
    }, 3000);
  }

  const estilo = document.createElement("style");
  estilo.textContent = `
    .bookora-botao {
      position: fixed; right: 22px; bottom: 22px; z-index: 9998;
      border: 0; border-radius: 30px; padding: 13px 20px;
      background: #76543d; color: white; font-weight: 700;
      cursor: pointer; box-shadow: 0 4px 15px #0003;
    }
    .bookora-fundo {
      display: none; position: fixed; inset: 0; z-index: 9999;
      background: #0009; padding: 20px; overflow-y: auto;
    }
    .bookora-painel {
      max-width: 850px; margin: 25px auto; padding: 25px;
      border-radius: 16px; background: #fffaf2; color: #30251e;
      font-family: Arial, sans-serif; box-shadow: 0 10px 40px #0004;
    }
    .bookora-topo { display:flex; justify-content:space-between; align-items:center; gap:12px; }
    .bookora-topo h2 { margin: 0 0 16px; }
    .bookora-fechar { border:0; background:transparent; font-size:28px; cursor:pointer; }
    .bookora-abas { display:flex; flex-wrap:wrap; gap:8px; margin:12px 0 20px; }
    .bookora-abas button, .bookora-acao {
      border:0; border-radius:8px; padding:10px 13px; cursor:pointer;
      background:#76543d; color:white; font-weight:600;
    }
    .bookora-abas button.ativo { background:#34251c; }
    .bookora-conteudo { display:none; }
    .bookora-conteudo.ativo { display:block; }
    .bookora-form { display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:12px; }
    .bookora-form label { display:flex; flex-direction:column; gap:5px; font-size:14px; }
    .bookora-form input, .bookora-form select {
      width:100%; box-sizing:border-box; padding:10px; border:1px solid #cbbba8;
      border-radius:7px; background:white; color:#30251e;
    }
    .bookora-form button { grid-column:1/-1; }
    .bookora-lista { margin-top:18px; }
    .bookora-item { padding:11px 0; border-bottom:1px solid #e3d8ca; line-height:1.5; }
    .bookora-vazio { color:#76685d; padding:12px 0; }
    .bookora-aviso {
      display:none; position:fixed; right:20px; top:20px; z-index:10001;
      background:#34251c; color:white; padding:13px 18px; border-radius:8px;
      box-shadow:0 4px 15px #0003;
    }
    @media(max-width:600px) {
      .bookora-painel { padding:17px; margin:5px auto; }
      .bookora-botao { right:12px; bottom:12px; }
    }
  `;
  document.head.appendChild(estilo);

  const botaoAbrir = criarElemento("button", "Gerenciar biblioteca", "bookora-botao");
  botaoAbrir.type = "button";
  document.body.appendChild(botaoAbrir);

  const fundo = criarElemento("div", "", "bookora-fundo");
  fundo.id = "bookora-fundo";

  const painel = criarElemento("section", "", "bookora-painel");
  painel.setAttribute("role", "dialog");
  painel.setAttribute("aria-modal", "true");
  painel.setAttribute("aria-label", "Gerenciamento da biblioteca");

  const topo = criarElemento("div", "", "bookora-topo");
  topo.appendChild(criarElemento("h2", "Gerenciamento Bookora"));

  const fechar = criarElemento("button", "×", "bookora-fechar");
  fechar.type = "button";
  fechar.setAttribute("aria-label", "Fechar");
  topo.appendChild(fechar);
  painel.appendChild(topo);

  const abas = criarElemento("div", "", "bookora-abas");
  const conteudos = criarElemento("div");

  const nomesAbas = [
    ["livros", "Livros"],
    ["usuarios", "Usuários"],
    ["emprestimos", "Empréstimos"],
    ["devolucoes", "Devoluções"],
    ["consulta", "Consultar"]
  ];

  nomesAbas.forEach(([id, nome], indice) => {
    const aba = criarElemento("button", nome);
    aba.type = "button";
    aba.addEventListener("click", () => selecionarAba(id));

    if (indice === 0) aba.classList.add("ativo");
    abas.appendChild(aba);

    const conteudo = criarElemento("section", "", "bookora-conteudo");
    conteudo.id = "bookora-" + id;

    if (indice === 0) conteudo.classList.add("ativo");
    conteudos.appendChild(conteudo);
  });

  painel.appendChild(abas);
  painel.appendChild(conteudos);
  fundo.appendChild(painel);
  document.body.appendChild(fundo);

  function selecionarAba(id) {
    abas.querySelectorAll("button").forEach((aba, indice) => {
      aba.classList.toggle("ativo", nomesAbas[indice][0] === id);
    });

    conteudos.querySelectorAll(".bookora-conteudo").forEach((conteudo) => {
      conteudo.classList.toggle("ativo", conteudo.id === "bookora-" + id);
    });

    atualizarTelas();
  }

  function abrirPainel() {
    fundo.style.display = "block";
    atualizarTelas();
  }

  function fecharPainel() {
    fundo.style.display = "none";
  }

  botaoAbrir.addEventListener("click", abrirPainel);
  fechar.addEventListener("click", fecharPainel);

  fundo.addEventListener("click", (evento) => {
    if (evento.target === fundo) fecharPainel();
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fecharPainel();
  });

  function criarCampo(formulario, rotulo, nome, tipo = "text", obrigatorio = true) {
    const label = criarElemento("label", rotulo);
    const input = document.createElement("input");

    input.name = nome;
    input.type = tipo;

    if (obrigatorio) input.required = true;

    label.appendChild(input);
    formulario.appendChild(label);

    return input;
  }

  function criarSelect(formulario, rotulo, nome, opcoes) {
    const label = criarElemento("label", rotulo);
    const select = document.createElement("select");

    select.name = nome;
    select.required = true;

    const inicial = criarElemento("option", "Selecione...");
    inicial.value = "";
    select.appendChild(inicial);

    opcoes.forEach((opcao) => {
      const option = criarElemento("option", opcao.texto);
      option.value = opcao.valor;
      select.appendChild(option);
    });

    label.appendChild(select);
    formulario.appendChild(label);

    return select;
  }

  function criarFormulario(id, campos, aoEnviar, textoBotao) {
    const area = document.getElementById("bookora-" + id);
    area.replaceChildren();

    const form = criarElemento("form", "", "bookora-form");

    campos.forEach((campo) => {
      if (campo.tipo === "select") {
        criarSelect(form, campo.rotulo, campo.nome, campo.opcoes());
      } else {
        criarCampo(
          form,
          campo.rotulo,
          campo.nome,
          campo.tipo || "text",
          campo.obrigatorio !== false
        );
      }
    });

    const botao = criarElemento("button", textoBotao, "bookora-acao");
    botao.type = "submit";
    form.appendChild(botao);

    form.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const valores = Object.fromEntries(new FormData(form).entries());

      aoEnviar(valores);
      form.reset();
      atualizarTelas();
    });

    area.appendChild(form);
    area.appendChild(criarElemento("div", "", "bookora-lista"));
  }

  function lista(id, itens, montarTexto) {
    const area = document.querySelector("#bookora-" + id + " .bookora-lista");

    if (!area) return;

    area.replaceChildren();

    if (!itens.length) {
      area.appendChild(
        criarElemento("p", "Nenhum registro encontrado.", "bookora-vazio")
      );
      return;
    }

    itens.forEach((item) => {
      const linha = criarElemento("div", "", "bookora-item");
      linha.textContent = montarTexto(item);
      area.appendChild(linha);
    });
  }

  function disponivel(livroId) {
    return !dados.emprestimos.some((emprestimo) =>
      emprestimo.livroId === livroId && !emprestimo.devolvido
    );
  }

  function mostrarLivrosNoCatalogo() {
    const grade = document.querySelector(".book-grid");

    if (!grade) return;

    grade.querySelectorAll(".bookora-cadastrado").forEach(card => card.remove());

    dados.livros.forEach(livro => {
      const card = criarElemento("article", "", "book-card bookora-cadastrado");

      const capa = criarElemento("div", "", "book-cover");
      capa.appendChild(criarElemento("span", "Bookora", "book-badge"));

      card.appendChild(capa);
      card.appendChild(criarElemento("h3", livro.titulo, "book-title"));
      card.appendChild(criarElemento("p", livro.autor, "book-author"));

      card.appendChild(criarElemento(
        "p",
        disponivel(livro.id) ? "Disponível para empréstimo" : "Emprestado",
        "bookora-status"
      ));

      grade.appendChild(card);
    });
  }

  function atualizarTelas() {
    // Cadastro de livros
    criarFormulario("livros", [
      { rotulo: "Título", nome: "titulo" },
      { rotulo: "Autor", nome: "autor" },
      { rotulo: "ISBN (opcional)", nome: "isbn", obrigatorio: false }
    ], (v) => {
      const titulo = v.titulo.trim();
      const autor = v.autor.trim();

      if (!titulo || !autor) {
        return mostrarMensagem("Preencha título e autor.");
      }

      if (v.isbn && dados.livros.some(l => l.isbn === v.isbn.trim())) {
        return mostrarMensagem("Já existe um livro com esse ISBN.");
      }

      dados.livros.push({
        id: String(Date.now()) + Math.random().toString(16).slice(2),
        titulo,
        autor,
        isbn: v.isbn.trim()
      });

      salvar();
      mostrarLivrosNoCatalogo();
      mostrarMensagem("Livro cadastrado!");
    }, "Cadastrar livro");

    lista("livros", dados.livros, (livro) =>
      `${livro.titulo} — ${livro.autor} | ${disponivel(livro.id) ? "Disponível" : "Emprestado"}`
    );

    // Cadastro de usuários
    criarFormulario("usuarios", [
      { rotulo: "Nome completo", nome: "nome" },
      { rotulo: "E-mail", nome: "email", tipo: "email" }
    ], (v) => {
      const email = v.email.trim().toLowerCase();

      if (dados.usuarios.some(u => u.email === email)) {
        return mostrarMensagem("Este e-mail já está cadastrado.");
      }

      dados.usuarios.push({
        id: String(Date.now()) + Math.random().toString(16).slice(2),
        nome: v.nome.trim(),
        email
      });

      salvar();
      mostrarMensagem("Usuário cadastrado!");
    }, "Cadastrar usuário");

    lista("usuarios", dados.usuarios, (usuario) =>
      `${usuario.nome} — ${usuario.email}`
    );

    // Empréstimos
    criarFormulario("emprestimos", [
      {
        rotulo: "Livro",
        nome: "livroId",
        tipo: "select",
        opcoes: () => dados.livros
          .filter(l => disponivel(l.id))
          .map(l => ({ valor: l.id, texto: l.titulo }))
      },
      {
        rotulo: "Usuário",
        nome: "usuarioId",
        tipo: "select",
        opcoes: () => dados.usuarios.map(u => ({
          valor: u.id,
          texto: u.nome
        }))
      },
      {
        rotulo: "Data de devolução prevista",
        nome: "dataPrevista",
        tipo: "date"
      }
    ], (v) => {
      if (!v.livroId || !v.usuarioId) {
        return mostrarMensagem("Cadastre livros e usuários antes.");
      }

      if (!disponivel(v.livroId)) {
        return mostrarMensagem("Este livro não está disponível.");
      }

      dados.emprestimos.push({
        id: String(Date.now()) + Math.random().toString(16).slice(2),
        livroId: v.livroId,
        usuarioId: v.usuarioId,
        dataEmprestimo: new Date().toISOString().slice(0, 10),
        dataPrevista: v.dataPrevista,
        devolvido: false
      });

      salvar();
      mostrarMensagem("Empréstimo registrado!");
    }, "Registrar empréstimo");

    lista("emprestimos", dados.emprestimos.filter(e => !e.devolvido), (e) => {
      const livro = dados.livros.find(l => l.id === e.livroId);
      const usuario = dados.usuarios.find(u => u.id === e.usuarioId);

      return `${livro ? livro.titulo : "Livro removido"} — ${usuario ? usuario.nome : "Usuário removido"} | Devolver até: ${e.dataPrevista || "Não informada"}`;
    });

    // Devoluções
    criarFormulario("devolucoes", [
      {
        rotulo: "Empréstimo em aberto",
        nome: "emprestimoId",
        tipo: "select",
        opcoes: () => dados.emprestimos
          .filter(e => !e.devolvido)
          .map(e => {
            const livro = dados.livros.find(l => l.id === e.livroId);
            const usuario = dados.usuarios.find(u => u.id === e.usuarioId);

            return {
              valor: e.id,
              texto: `${livro ? livro.titulo : "Livro"} — ${usuario ? usuario.nome : "Usuário"}`
            };
          })
      }
    ], (v) => {
      const emprestimo = dados.emprestimos.find(
        e => e.id === v.emprestimoId && !e.devolvido
      );

      if (!emprestimo) {
        return mostrarMensagem("Empréstimo não encontrado.");
      }

      emprestimo.devolvido = true;
      emprestimo.dataDevolucao = new Date().toISOString().slice(0, 10);

      salvar();
      mostrarMensagem("Devolução registrada!");
    }, "Registrar devolução");

    lista("devolucoes", dados.emprestimos.filter(e => e.devolvido), (e) => {
      const livro = dados.livros.find(l => l.id === e.livroId);

      return `${livro ? livro.titulo : "Livro removido"} — Devolvido em ${e.dataDevolucao}`;
    });

    // Consulta de disponibilidade
    const consulta = document.getElementById("bookora-consulta");
    consulta.replaceChildren();

    const campoBusca = document.createElement("input");
    campoBusca.type = "search";
    campoBusca.placeholder = "Pesquisar por título, autor ou ISBN...";
    campoBusca.style.cssText = `
      width:100%;
      box-sizing:border-box;
      padding:11px;
      border:1px solid #cbbba8;
      border-radius:7px;
    `;

    consulta.appendChild(campoBusca);

    const resultado = criarElemento("div", "", "bookora-lista");
    consulta.appendChild(resultado);

    function pesquisar() {
      const termo = campoBusca.value.toLowerCase().trim();
      resultado.replaceChildren();

      const encontrados = dados.livros.filter(l =>
        `${l.titulo} ${l.autor} ${l.isbn}`.toLowerCase().includes(termo)
      );

      if (!encontrados.length) {
        resultado.appendChild(
          criarElemento("p", "Nenhum livro encontrado.", "bookora-vazio")
        );
      }

      encontrados.forEach(livro => {
        resultado.appendChild(criarElemento(
          "div",
          `${livro.titulo} — ${livro.autor} | ${disponivel(livro.id) ? "Disponível" : "Emprestado"}`,
          "bookora-item"
        ));
      });
    }

    campoBusca.addEventListener("input", pesquisar);
    pesquisar();
  }

  mostrarLivrosNoCatalogo();

  // Busca do cabeçalho
  document.querySelectorAll(".nav-search input[type='search']").forEach((campo) => {
    campo.addEventListener("input", () => {
      const termo = campo.value.toLowerCase().trim();

      document.querySelectorAll(".book-card").forEach((card) => {
        const texto = card.textContent.toLowerCase();
        card.style.display = texto.includes(termo) ? "" : "none";
      });
    });

    const formulario = campo.closest("form");

    if (formulario) {
      formulario.addEventListener("submit", (evento) => evento.preventDefault());
    }
  });

  // Formulário demonstrativo da newsletter
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      mostrarMensagem("Inscrição demonstrativa: não há envio de e-mail configurado.");
    });
  });
})();