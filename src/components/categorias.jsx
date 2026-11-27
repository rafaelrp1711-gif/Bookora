import { Link } from 'react-router-dom'

function Categorias({ livros = [] }) {

  const categorias = [
    { nome: 'Fantasia', icone: '🐉' },
    { nome: 'Romance', icone: '❤️' },
    { nome: 'Ficção', icone: '📖' },
    { nome: 'Clássicos', icone: '📜' },
    { nome: 'Ficção Científica', icone: '🚀' },
    { nome: 'Mistério', icone: '🔍' },
    { nome: 'Biografia', icone: '👤' },
    { nome: 'Desenvolvimento Pessoal', icone: '💡' }
  ]

  return (

    <section className="section" id="categorias">

      <div className="container">

        <span className="eyebrow">
          Descubra novas histórias
        </span>

        <h2 className="section-title">
          Categorias literárias
        </h2>

        <p>
          Explore nossa biblioteca pelo seu gênero favorito.
        </p>

        <div className="generos-grid">

          {categorias.map(categoria => {

            const quantidade = livros.filter(
              livro => livro.genero === categoria.nome
            ).length

            return (

              <Link
                key={categoria.nome}
                to={`/livros?genero=${encodeURIComponent(categoria.nome)}`}
                className="explorar-card"
              >

                <span className="explorar-icone">
                  {categoria.icone}
                </span>

                <h3>{categoria.nome}</h3>

                <span className="genero-quantidade">
                  {quantidade} livro(s)
                </span>

                <span className="explorar-seta">
                  Explorar →
                </span>

              </Link>

            )

          })}

        </div>

        <div className="categorias-todos">

          <Link to="/livros" className="btn btn-primary">
            Explorar todos os livros
          </Link>

        </div>

      </div>

    </section>

  )

}

export default Categorias