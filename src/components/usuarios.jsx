import { useState } from 'react'

function Usuarios({ usuarios, setUsuarios }) {

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [mensagem, setMensagem] = useState('')

  function cadastrarUsuario(evento) {

    evento.preventDefault()

    if (!nome.trim() || !email.trim()) {
      setMensagem('Preencha todos os campos!')
      return
    }

    const emailExiste = usuarios.some(
      usuario => usuario.email.toLowerCase() === email.trim().toLowerCase()
    )

    if (emailExiste) {
      setMensagem('Este e-mail já está cadastrado!')
      return
    }

    const novoUsuario = {
      id: Date.now(),
      nome: nome.trim(),
      email: email.trim()
    }

    setUsuarios([...usuarios, novoUsuario])

    setNome('')
    setEmail('')
    setMensagem('Usuário cadastrado com sucesso!')
  }

  return (
    <section className="section" id="usuarios">

      <div className="container">

        <div className="painel-cadastro">

          <span className="eyebrow">
            Comunidade Bookora
          </span>

          <h2 className="section-title">
            Cadastro de usuários
          </h2>

          <p>
            Cadastre novos leitores na biblioteca.
          </p>

          <form
            className="formulario-bookora"
            onSubmit={cadastrarUsuario}
          >

            <label>
              Nome completo

              <input
                type="text"
                placeholder="Digite o nome do leitor"
                value={nome}
                onChange={e => setNome(e.target.value)}
                required
              />
            </label>

            <label>
              E-mail

              <input
                type="email"
                placeholder="leitor@exemplo.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </label>

            <button type="submit" className="btn btn-primary">
              + Cadastrar usuário
            </button>

          </form>

          {mensagem && (
            <p className="mensagem-cadastro" role="status">
              {mensagem}
            </p>
          )}

        </div>

        <div className="usuarios-cabecalho">

          <h2 className="section-title">
            Usuários cadastrados
          </h2>

          <span className="usuarios-total">
            {usuarios.length} leitor(es)
          </span>

        </div>

        <div className="usuarios-grid">

          {usuarios.map(usuario => (

            <article
              className="usuario-card"
              key={usuario.id}
            >

              <div className="usuario-avatar">
                {usuario.nome.charAt(0).toUpperCase()}
              </div>

              <div className="usuario-dados">

                <h3>{usuario.nome}</h3>

                <p>{usuario.email}</p>

                <span className="usuario-status">
                  Leitor cadastrado
                </span>

              </div>

            </article>

          ))}

        </div>

        {usuarios.length === 0 && (
          <p>Nenhum usuário cadastrado.</p>
        )}

      </div>

    </section>
  )
}

export default Usuarios