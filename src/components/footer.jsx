import { Link } from 'react-router-dom'

function Footer() {

  return (
    <footer className="bookora-footer">

      <div className="container">

        <div className="bookora-footer-grid">

          <div className="bookora-footer-marca">

            <Link to="/" className="logo">

              <span className="logo-mark"></span>

              Bookora

            </Link>

            <p>
              Um lugar para guardar, descobrir
              e viver livros.
            </p>

            <span className="footer-etiqueta">
              Sistema de Gestão de Biblioteca
            </span>

          </div>

          <div className="bookora-footer-coluna">

            <h3>Explorar</h3>

            <Link to="/">Descobrir</Link>

            <Link to="/livros">Catálogo de livros</Link>

            <Link to="/#lancamentos">Lançamentos</Link>

            <Link to="/perfil">Minha Biblioteca</Link>

          </div>

          <div className="bookora-footer-coluna">

            <h3>Gerenciamento</h3>

            <Link to="/#destaques">
              Cadastro de livros
            </Link>

            <Link to="/#usuarios">
              Cadastro de usuários
            </Link>

            <Link to="/#emprestimos">
              Empréstimos e devoluções
            </Link>

          </div>

          <div className="bookora-footer-coluna">

            <h3>Comunidade</h3>

            <Link to="/#clube">
              Clube do Livro
            </Link>

            <Link to="/perfil#desafios">
              Desafios de leitura
            </Link>

            <Link to="/perfil#ranking">
              Ranking de leitores
            </Link>

          </div>

        </div>

        <div className="bookora-footer-final">

          <p>
            © {new Date().getFullYear()} Bookora.
            Todos os direitos reservados.
          </p>

          <p>
            Projeto de Desenvolvimento de Sistemas — SENAI
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer