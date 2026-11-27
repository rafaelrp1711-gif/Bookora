import { Link } from 'react-router-dom'
import Capa from './capa.jsx'

function Hero() {

  return (
    <section className="hero">

      <div className="container">

        <div className="hero-copy">

          <span className="eyebrow">
            Sua próxima leitura começa aqui
          </span>

          <h1>
            Um lugar para <em>guardar</em>,
            <br />
            descobrir e <em>viver</em> livros.
          </h1>

          <p className="lede">
            Organize sua biblioteca pessoal, acompanhe metas de leitura,
            ganhe conquistas e receba recomendações feitas sob medida
            para o seu gosto literário.
          </p>

          <div className="hero-cta">

            <Link to="/perfil" className="btn btn-primary">
              Criar minha estante
            </Link>

            <Link to="/livros" className="btn btn-secondary">
              Explorar livros
            </Link>

          </div>

          <div className="hero-stats">

            <div className="hero-stat">
              <b>01</b>
              <span>Biblioteca digital</span>
            </div>

            <div className="hero-stat">
              <b>100%</b>
              <span>Organização digital</span>
            </div>

            <div className="hero-stat">
              <b>24h</b>
              <span>Seu acervo pessoal</span>
            </div>

          </div>

        </div>

        <div className="hero-visual">

          <div className="hero-glow"></div>

          <div className="hero-shelf">

            <div className="hero-book b1 floating">
              <Capa livro={{
                titulo: 'A Sombra do Vento',
                autor: 'Carlos Ruiz Zafón'
              }} />
            </div>

            <div className="hero-book b2 floating">
              <Capa livro={{
                titulo: 'Circe',
                autor: 'Madeline Miller'
              }} />
            </div>

            <div className="hero-book b3 floating">
              <Capa livro={{
                titulo: 'Duna',
                autor: 'Frank Herbert'
              }} />
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero