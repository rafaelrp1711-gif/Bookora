import { useState } from 'react'
import { Link } from 'react-router-dom'
import Desafios from '../components/desafios.jsx'
import Ranking from '../components/ranking.jsx'

function Perfil({ usuarios, emprestimos }) {

  const [usuarioId, setUsuarioId] = useState('')

  const usuario = usuarios.find(
    item => item.id === Number(usuarioId)
  )

  const historico = emprestimos.filter(
    item => item.usuarioId === Number(usuarioId)
  )

  const ativos = historico.filter(
    item => !item.devolvido
  )

  const devolvidos = historico.filter(
    item => item.devolvido
  )

  return (
    <main className="section pagina-perfil">

      <div className="container">

        <div className="perfil-cabecalho">

          <span className="eyebrow">
            Seu espaço literário
          </span>

          <h1>Minha Biblioteca</h1>

          <p>
            Acompanhe seus empréstimos, conquistas
            e evolução na Bookora.
          </p>

          <label>
            Selecione seu perfil

            <select
              className="perfil-select"
              value={usuarioId}
              onChange={e => setUsuarioId(e.target.value)}
            >

              <option value="">
                Escolha um leitor
              </option>

              {usuarios.map(item => (
                <option key={item.id} value={item.id}>
                  {item.nome}
                </option>
              ))}

            </select>

          </label>

          <Link to="/#usuarios" className="perfil-link">
            Ainda não possui cadastro? Cadastre-se
          </Link>

        </div>

        {usuario ? (

          <>

            <div className="perfil-banner">

              <div className="perfil-avatar-novo">
                {usuario.nome.charAt(0).toUpperCase()}
              </div>

              <div>

                <span className="perfil-etiqueta">
                  LEITOR BOOKORA
                </span>

                <h2>{usuario.nome}</h2>

                <p>{usuario.email}</p>

              </div>

            </div>

            <div className="perfil-resumo">

              <div className="perfil-resumo-card">

                <span>📚</span>

                <h2>{historico.length}</h2>

                <p>Total de empréstimos</p>

              </div>

              <div className="perfil-resumo-card">

                <span>📖</span>

                <h2>{ativos.length}</h2>

                <p>Empréstimos ativos</p>

              </div>

              <div className="perfil-resumo-card">

                <span>✓</span>

                <h2>{devolvidos.length}</h2>

                <p>Livros devolvidos</p>

              </div>

            </div>

            <h2 className="section-title">
              Meu histórico de empréstimos
            </h2>

            <div className="emprestimos-lista">

              {[...historico].reverse().map(item => (

                <article
                  className="emprestimo-card"
                  key={item.id}
                >

                  <div className="emprestimo-dados">

                    <h3>{item.livro}</h3>

                    <p>Empréstimo: {item.data}</p>

                    {item.devolvido && (
                      <p>
                        Devolução: {item.dataDevolucao}
                      </p>
                    )}

                  </div>

                  <span className={
                    item.devolvido
                      ? 'status-disponivel'
                      : 'status-emprestado'
                  }>

                    {item.devolvido
                      ? 'Devolvido'
                      : 'Emprestado'}

                  </span>

                </article>

              ))}

            </div>

            {historico.length === 0 && (

              <div className="perfil-vazio">

                <h3>Sua história começa aqui!</h3>

                <p>
                  Você ainda não possui empréstimos.
                </p>

                <Link
                  to="/livros"
                  className="btn btn-primary"
                >
                  Explorar livros
                </Link>

              </div>

            )}

          </>

        ) : (

          <div className="perfil-vazio">

            <span>📚</span>

            <h3>Bem-vindo à sua biblioteca!</h3>

            <p>
              Selecione um usuário para visualizar
              seu perfil e histórico.
            </p>

          </div>

        )}

        <Desafios devolvidos={devolvidos.length} />

        <Ranking
          usuarios={usuarios}
          emprestimos={emprestimos}
        />

        <Link to="/livros" className="btn btn-primary">
          Explorar catálogo
        </Link>

      </div>

    </main>
  )
}

export default Perfil