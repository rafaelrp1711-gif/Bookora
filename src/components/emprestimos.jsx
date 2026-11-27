import { useState } from 'react'

function Emprestimos({
  livros,
  setLivros,
  usuarios,
  emprestimos,
  setEmprestimos
}) {

  const [livroId, setLivroId] = useState('')
  const [usuarioId, setUsuarioId] = useState('')
  const [mensagem, setMensagem] = useState('')

  function realizarEmprestimo(evento) {

    evento.preventDefault()

    const livro = livros.find(
      item => item.id === Number(livroId)
    )

    const usuario = usuarios.find(
      item => item.id === Number(usuarioId)
    )

    if (!livro || !usuario || !livro.disponivel) {
      setMensagem('Não foi possível realizar o empréstimo!')
      return
    }

    const novoEmprestimo = {
      id: Date.now(),
      livroId: livro.id,
      usuarioId: usuario.id,
      livro: livro.titulo,
      usuario: usuario.nome,
      data: new Date().toLocaleDateString('pt-BR'),
      devolvido: false
    }

    setEmprestimos([...emprestimos, novoEmprestimo])

    setLivros(livros.map(item =>
      item.id === livro.id
        ? { ...item, disponivel: false }
        : item
    ))

    setLivroId('')
    setUsuarioId('')
    setMensagem('Empréstimo realizado com sucesso!')
  }

  function devolverLivro(emprestimo) {

    if (emprestimo.devolvido) {
      return
    }

    setEmprestimos(emprestimos.map(item =>
      item.id === emprestimo.id
        ? {
            ...item,
            devolvido: true,
            dataDevolucao: new Date().toLocaleDateString('pt-BR')
          }
        : item
    ))

    setLivros(livros.map(livro =>
      livro.id === emprestimo.livroId
        ? { ...livro, disponivel: true }
        : livro
    ))

    setMensagem('Livro devolvido com sucesso!')
  }

  const livrosDisponiveis = livros.filter(
    livro => livro.disponivel
  )

  const ativos = emprestimos.filter(
    item => !item.devolvido
  )

  const devolvidos = emprestimos.filter(
    item => item.devolvido
  )

  return (
    <section className="section" id="emprestimos">

      <div className="container">

        <div className="painel-cadastro">

          <span className="eyebrow">
            Gerenciamento da biblioteca
          </span>

          <h2 className="section-title">
            Controle de empréstimos
          </h2>

          <p>
            Registre empréstimos e acompanhe as devoluções.
          </p>

          <form
            className="formulario-bookora"
            onSubmit={realizarEmprestimo}
          >

            <label>
              Livro disponível

              <select
                value={livroId}
                onChange={e => setLivroId(e.target.value)}
                required
              >

                <option value="">
                  Selecione um livro
                </option>

                {livrosDisponiveis.map(livro => (
                  <option key={livro.id} value={livro.id}>
                    {livro.titulo}
                  </option>
                ))}

              </select>

            </label>

            <label>
              Leitor

              <select
                value={usuarioId}
                onChange={e => setUsuarioId(e.target.value)}
                required
              >

                <option value="">
                  Selecione um usuário
                </option>

                {usuarios.map(usuario => (
                  <option key={usuario.id} value={usuario.id}>
                    {usuario.nome}
                  </option>
                ))}

              </select>

            </label>

            <button type="submit" className="btn btn-primary">
              Registrar empréstimo
            </button>

          </form>

          {mensagem && (
            <p className="mensagem-cadastro" role="status">
              {mensagem}
            </p>
          )}

        </div>

        <h2 className="section-title">
          Visão geral
        </h2>

        <div className="catalogo-estatisticas">

          <div className="catalogo-estatistica">
            <h3>{emprestimos.length}</h3>
            <p>Total de empréstimos</p>
          </div>

          <div className="catalogo-estatistica">
            <h3>{ativos.length}</h3>
            <p>Empréstimos ativos</p>
          </div>

          <div className="catalogo-estatistica">
            <h3>{devolvidos.length}</h3>
            <p>Livros devolvidos</p>
          </div>

        </div>

        <h2 className="section-title">
          Histórico de empréstimos
        </h2>

        <div className="emprestimos-lista">

          {[...emprestimos].reverse().map(item => (

            <article
              className="emprestimo-card"
              key={item.id}
            >

              <div className="emprestimo-dados">

                <h3>{item.livro}</h3>

                <p>Leitor: {item.usuario}</p>

                <p>Empréstimo: {item.data}</p>

                {item.devolvido && (
                  <p>Devolução: {item.dataDevolucao}</p>
                )}

              </div>

              <div className="emprestimo-acoes">

                <span className={
                  item.devolvido
                    ? 'status-disponivel'
                    : 'status-emprestado'
                }>
                  {item.devolvido
                    ? 'Devolvido'
                    : 'Emprestado'}
                </span>

                {!item.devolvido && (

                  <button
                    className="btn btn-primary"
                    onClick={() => devolverLivro(item)}
                  >
                    Devolver livro
                  </button>

                )}

              </div>

            </article>

          ))}

        </div>

        {emprestimos.length === 0 && (
          <p>Nenhum empréstimo registrado.</p>
        )}

      </div>

    </section>
  )
}

export default Emprestimos