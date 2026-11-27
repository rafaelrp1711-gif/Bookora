import Capa from './capa.jsx'

function Lancamentos({ livros }) {

  const recentes = [...livros].reverse().slice(0, 4)

  return (
    <section className="section" id="lancamentos">

      <div className="container">

        <span className="eyebrow">
          Novidades da biblioteca
        </span>

        <h2 className="section-title">
          Últimos lançamentos
        </h2>

        <p>
          Conheça os livros adicionados recentemente.
        </p>

        <div className="catalogo-grid">

          {recentes.map(livro => (

            <article className="book-card" key={livro.id}>

              <Capa livro={livro} />

              <h3 className="book-title">
                {livro.titulo}
              </h3>

              <p className="book-author">
                {livro.autor}
              </p>

              <p className={
                livro.disponivel
                  ? 'status-disponivel'
                  : 'status-emprestado'
              }>
                {livro.disponivel
                  ? 'Disponível'
                  : 'Emprestado'}
              </p>

            </article>

          ))}

        </div>

        {recentes.length === 0 && (
          <p>Nenhum livro cadastrado.</p>
        )}

      </div>

    </section>
  )
}

export default Lancamentos