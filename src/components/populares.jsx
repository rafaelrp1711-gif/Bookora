import Capa from './capa.jsx'

function Populares({ livros, emprestimos }) {

  const ranking = livros.map(livro => ({
    ...livro,
    quantidade: emprestimos.filter(
      item => item.livroId === livro.id
    ).length
  }))

  const populares = ranking
    .filter(livro => livro.quantidade > 0)
    .sort((a, b) => b.quantidade - a.quantidade)
    .slice(0, 4)

  return (
    <section className="section" id="populares">

      <div className="container">

        <span className="eyebrow">
          Favoritos dos leitores
        </span>

        <h2 className="section-title">
          Livros populares
        </h2>

        <p>Os livros mais emprestados da biblioteca.</p>

        <div className="catalogo-grid">

          {populares.map((livro, index) => (

            <article className="book-card" key={livro.id}>

              <span className="livro-posicao">
                #{index + 1} mais popular
              </span>

              <Capa livro={livro} />

              <h3 className="book-title">
                {livro.titulo}
              </h3>

              <p className="book-author">
                {livro.autor}
              </p>

              <p className="livro-quantidade">
                {livro.quantidade} empréstimo(s)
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

        {populares.length === 0 && (
          <p>Nenhum empréstimo registrado.</p>
        )}

      </div>

    </section>
  )
}

export default Populares