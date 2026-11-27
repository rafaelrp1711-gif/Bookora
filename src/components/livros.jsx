import { useState } from 'react'
import { useSearchParams, useLocation, Link } from 'react-router-dom'
import Capa from './capa.jsx'

function Livros({ livros, setLivros, pesquisa, setPesquisa }) {

  const location = useLocation()

  const catalogoCompleto = location.pathname === '/livros'

  const [titulo, setTitulo] = useState('')
  const [autor, setAutor] = useState('')
  const [genero, setGenero] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [disponibilidade, setDisponibilidade] = useState('todos')
  const [limite, setLimite] = useState(8)

  const [parametros, setParametros] = useSearchParams()

  const generoFiltro = parametros.get('genero') || ''

  const generos = [
    'Fantasia',
    'Romance',
    'Ficção',
    'Clássicos',
    'Ficção Científica',
    'Mistério',
    'Biografia',
    'Desenvolvimento Pessoal',
    'Outros'
  ]

  function normalizar(texto) {

    return texto
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')

  }

  function mostrarMais() {

    setLimite(anterior => anterior + 8)

  }

  function cadastrarLivro(evento) {

    evento.preventDefault()

    if (!titulo.trim() || !autor.trim() || !genero) {

      setMensagem('Preencha todos os campos!')
      return

    }

    const livroExiste = livros.some(livro =>

      normalizar(livro.titulo) === normalizar(titulo) &&
      normalizar(livro.autor) === normalizar(autor)

    )

    if (livroExiste) {

      setMensagem('Este livro já está cadastrado!')
      return

    }

    const novoLivro = {
      id: Date.now(),
      titulo: titulo.trim(),
      autor: autor.trim(),
      genero: genero,
      disponivel: true
    }

    setLivros([...livros, novoLivro])

    setTitulo('')
    setAutor('')
    setGenero('')
    setMensagem('Livro cadastrado com sucesso!')

  }

  function filtrarGenero(valor) {

    setLimite(8)

    if (valor) {

      setParametros({ genero: valor })

    } else {

      setParametros({})

    }

  }

  function limparFiltros() {

    setPesquisa('')
    setDisponibilidade('todos')
    setParametros({})
    setLimite(8)

  }

  const livrosFiltrados = livros.filter(livro => {

    const textoPesquisa = normalizar(pesquisa)

    const correspondePesquisa =
      normalizar(livro.titulo).includes(textoPesquisa) ||
      normalizar(livro.autor).includes(textoPesquisa)

    const correspondeGenero =
      !generoFiltro ||
      (livro.genero || 'Outros') === generoFiltro

    const correspondeDisponibilidade =
      disponibilidade === 'todos' ||
      (disponibilidade === 'disponiveis' && livro.disponivel) ||
      (disponibilidade === 'emprestados' && !livro.disponivel)

    return correspondePesquisa &&
      correspondeGenero &&
      correspondeDisponibilidade

  })

  const livrosExibidos = catalogoCompleto
    ? livrosFiltrados
    : livrosFiltrados.slice(0, limite)

  const disponiveis = livros.filter(
    livro => livro.disponivel
  ).length

  const emprestados = livros.filter(
    livro => !livro.disponivel
  ).length

  return (

    <section className="section" id="destaques">

      <div className="container">

        <div className="painel-cadastro">

          <span className="eyebrow">
            Gerenciamento do acervo
          </span>

          <h2 className="section-title">
            Cadastro de livros
          </h2>

          <p>Adicione novos títulos à biblioteca.</p>

          <form
            className="formulario-bookora"
            onSubmit={cadastrarLivro}
          >

            <label>
              Título do livro

              <input
                type="text"
                placeholder="Digite o título"
                value={titulo}
                onChange={e => setTitulo(e.target.value)}
                required
              />

            </label>

            <label>
              Autor

              <input
                type="text"
                placeholder="Digite o autor"
                value={autor}
                onChange={e => setAutor(e.target.value)}
                required
              />

            </label>

            <label>
              Gênero literário

              <select
                value={genero}
                onChange={e => setGenero(e.target.value)}
                required
              >

                <option value="">
                  Selecione o gênero
                </option>

                {generos.map(item => (

                  <option key={item} value={item}>
                    {item}
                  </option>

                ))}

              </select>

            </label>

            <button
              type="submit"
              className="btn btn-primary"
            >
              + Cadastrar livro
            </button>

          </form>

          {mensagem && (

            <p className="mensagem-cadastro" role="status">
              {mensagem}
            </p>

          )}

        </div>

        <span className="eyebrow">
          Nossa biblioteca
        </span>

        <h2 className="section-title">

          {catalogoCompleto
            ? 'Catálogo completo'
            : 'Explore nosso acervo'}

        </h2>

        <div className="catalogo-estatisticas">

          <div className="catalogo-estatistica">

            <h3>{livros.length}</h3>

            <p>Total de livros</p>

          </div>

          <div className="catalogo-estatistica">

            <h3>{disponiveis}</h3>

            <p>Disponíveis</p>

          </div>

          <div className="catalogo-estatistica">

            <h3>{emprestados}</h3>

            <p>Emprestados</p>

          </div>

        </div>

        <div className="filtros-bookora">

          <h3>Encontre sua próxima leitura</h3>

          <div className="filtros-grid">

            <label>
              Pesquisar livro

              <input
                type="search"
                placeholder="Título ou autor..."
                value={pesquisa}
                onChange={e => {

                  setPesquisa(e.target.value)
                  setLimite(8)

                }}
              />

            </label>

            <label>
              Gênero literário

              <select
                value={generoFiltro}
                onChange={e => filtrarGenero(e.target.value)}
              >

                <option value="">
                  Todos os gêneros
                </option>

                {generos.map(item => (

                  <option key={item} value={item}>
                    {item}
                  </option>

                ))}

              </select>

            </label>

            <label>
              Disponibilidade

              <select
                value={disponibilidade}
                onChange={e => {

                  setDisponibilidade(e.target.value)
                  setLimite(8)

                }}
              >

                <option value="todos">
                  Todos os livros
                </option>

                <option value="disponiveis">
                  Disponíveis
                </option>

                <option value="emprestados">
                  Emprestados
                </option>

              </select>

            </label>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={limparFiltros}
            >
              Limpar filtros
            </button>

          </div>

        </div>

        <p className="catalogo-resultados">

          {livrosFiltrados.length} livro(s) encontrado(s)

        </p>

        <div className="catalogo-grid">

          {livrosExibidos.map(livro => (

            <article className="book-card" key={livro.id}>

              <Capa livro={livro} />

              <span className="livro-genero">

                {livro.genero || 'Outros'}

              </span>

              <h3 className="book-title">

                {livro.titulo}

              </h3>

              <p className="book-author">

                {livro.autor}

              </p>

              <span className={
                livro.disponivel
                  ? 'status-disponivel'
                  : 'status-emprestado'
              }>

                {livro.disponivel
                  ? 'Disponível'
                  : 'Emprestado'}

              </span>

              {livro.disponivel && (

                <Link
                  to="/#emprestimos"
                  className="btn btn-primary"
                >
                  Realizar empréstimo
                </Link>

              )}

            </article>

          ))}

        </div>

        {livrosFiltrados.length > 0 && (

          <div className="catalogo-carregar">

            <p>

              Exibindo {livrosExibidos.length}
              {' '}de {livrosFiltrados.length} livros

            </p>

            {!catalogoCompleto && (

              <>

                {limite < livrosFiltrados.length && (

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={mostrarMais}
                  >
                    Ver mais livros ↓
                  </button>

                )}

                {limite > 8 && livrosFiltrados.length > 8 && (

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setLimite(8)}
                  >
                    Mostrar menos
                  </button>

                )}

                <Link
                  to="/livros"
                  className="btn btn-secondary"
                  onClick={() => setPesquisa('')}
                >
                  Acessar catálogo completo →
                </Link>

              </>

            )}

          </div>

        )}

        {livrosFiltrados.length === 0 && (

          <div className="perfil-vazio">

            <h3>Nenhum livro encontrado</h3>

            <p>
              Tente pesquisar outro título ou alterar os filtros.
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={limparFiltros}
            >
              Ver todos os livros
            </button>

          </div>

        )}

      </div>

    </section>

  )

}

export default Livros