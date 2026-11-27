import Livros from '../components/livros.jsx'
import Lancamentos from '../components/lancamentos.jsx'
import Populares from '../components/populares.jsx'
import Recomendacoes from '../components/recomendacoes.jsx'
import { Link } from 'react-router-dom'

function Livro({
  livros,
  setLivros,
  pesquisa,
  setPesquisa,
  emprestimos
}) {

  return (

    <main>

      <section className="biblioteca-banner">

        <div className="container">

          <span className="eyebrow">
            BOOKORA — BIBLIOTECA DIGITAL
          </span>

          <h1>Explore nossa biblioteca</h1>

          <p>
            Descubra novas histórias, encontre seus autores
            favoritos e escolha sua próxima leitura.
          </p>

          <div className="biblioteca-numeros">

            <div>

              <strong>{livros.length}</strong>

              <span>Livros cadastrados</span>

            </div>

            <div>

              <strong>
                {livros.filter(livro => livro.disponivel).length}
              </strong>

              <span>Livros disponíveis</span>

            </div>

            <div>

              <strong>
                {new Set(livros.map(livro => livro.genero || 'Outros')).size}
              </strong>

              <span>Gêneros literários</span>

            </div>

          </div>

          <Link to="/" className="btn btn-secondary">

            Voltar para o início

          </Link>

        </div>

      </section>

      <Livros
        livros={livros}
        setLivros={setLivros}
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
      />

      <Lancamentos livros={livros} />

      <Populares
        livros={livros}
        emprestimos={emprestimos}
      />

      <Recomendacoes livros={livros} />

    </main>

  )

}

export default Livro