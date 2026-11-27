import { Link } from 'react-router-dom'
import Capa from './capa.jsx'

function Recomendacoes({ livros }) {

  const recomendados = livros
    .filter(livro => livro.disponivel)
    .slice(0, 4)

  return (
    <section className="section" id="recomendacoes">

      <div className="container">

        <span className="eyebrow">
          Sua próxima leitura
        </span>

        <h2 className="section-title">
          Recomendações de leitura
        </h2>

        <p>
          Descubra livros disponíveis para empréstimo.
        </p>

        <div className="catalogo-grid">

          {recomendados.map(livro => (

            <article
              className="book-card"
              key={livro.id}
            >

              <Capa livro={livro} />

              <h3 className="book-title">
                {livro.titulo}
              </h3>

              <p className="book-author">
                {livro.autor}
              </p>

              <span className="status-disponivel">
                Disponível
              </span>

              <Link
                to="/#emprestimos"
                className="btn btn-primary"
              >
                Realizar empréstimo
              </Link>

            </article>

          ))}

        </div>

        {recomendados.length === 0 && (

          <div className="perfil-vazio">

            <h3>Nenhum livro disponível</h3>

            <p>
              Aguarde novas devoluções ou cadastre
              novos livros na biblioteca.
            </p>

            <Link
              to="/#destaques"
              className="btn btn-primary"
            >
              Cadastrar livros
            </Link>

          </div>

        )}

      </div>

    </section>
  )
}

export default Recomendacoes