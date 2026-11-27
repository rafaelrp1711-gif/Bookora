import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

function Header({ pesquisa, setPesquisa }) {

  const navigate = useNavigate()

  const [menuAberto, setMenuAberto] = useState(false)

  function buscarLivro(evento) {

    evento.preventDefault()

    navigate('/#destaques')

    setMenuAberto(false)
  }

  function fecharMenu() {
    setMenuAberto(false)
  }

  return (
    <header className="site-header">

      <div className="container nav">

        <Link
          to="/"
          className="logo"
          onClick={fecharMenu}
        >

          <span className="logo-mark"></span>

          Bookora

        </Link>

        <nav className={
          menuAberto
            ? 'nav-links menu-aberto'
            : 'nav-links'
        }>

          <NavLink to="/" end onClick={fecharMenu}>
            Descobrir
          </NavLink>

          <NavLink to="/livros" onClick={fecharMenu}>
            Livros
          </NavLink>

          <NavLink to="/perfil" onClick={fecharMenu}>
            Minha Biblioteca
          </NavLink>

          <Link
            to="/perfil#desafios"
            onClick={fecharMenu}
          >
            Desafios
          </Link>

          <Link
            to="/perfil#ranking"
            onClick={fecharMenu}
          >
            Ranking
          </Link>

          <form
            className="busca-mobile"
            onSubmit={buscarLivro}
          >

            <input
              type="search"
              placeholder="Buscar livros..."
              aria-label="Buscar livros"
              value={pesquisa}
              onChange={e => setPesquisa(e.target.value)}
            />

            <button
              type="submit"
              className="btn btn-primary"
            >
              Buscar
            </button>

          </form>

        </nav>

        <form
          className="nav-search"
          role="search"
          onSubmit={buscarLivro}
        >

          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >

            <circle cx="11" cy="11" r="7" />

            <path d="M21 21l-4.3-4.3" />

          </svg>

          <input
            type="search"
            placeholder="Buscar livros, autores..."
            aria-label="Buscar livros"
            value={pesquisa}
            onChange={e => setPesquisa(e.target.value)}
          />

        </form>

        <div className="nav-actions">

          <Link
            to="/perfil"
            className="nav-avatar"
            aria-label="Meu perfil"
            onClick={fecharMenu}
          >

            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >

              <circle cx="12" cy="8" r="4" />

              <path d="M4 21v-2a8 8 0 0 1 16 0v2" />

            </svg>

          </Link>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
          >

            {menuAberto ? '✕' : '☰'}

          </button>

        </div>

      </div>

    </header>
  )
}

export default Header