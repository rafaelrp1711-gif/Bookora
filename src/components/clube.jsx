import { useState, useEffect } from 'react'

function Clube({ usuarios }) {

  const [membros, setMembros] = useState(() => {
    return JSON.parse(
      localStorage.getItem('bookora_clube') || '[]'
    )
  })

  const [usuarioId, setUsuarioId] = useState('')
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    localStorage.setItem(
      'bookora_clube',
      JSON.stringify(membros)
    )
  }, [membros])

  function participar(evento) {

    evento.preventDefault()

    const usuario = usuarios.find(
      item => item.id === Number(usuarioId)
    )

    if (!usuario) {
      setMensagem('Selecione um usuário!')
      return
    }

    if (membros.some(membro => membro.id === usuario.id)) {
      setMensagem('Este usuário já participa do clube!')
      return
    }

    setMembros([...membros, usuario])
    setUsuarioId('')
    setMensagem('Bem-vindo ao Clube do Livro!')
  }

  return (
    <section className="section" id="clube">

      <div className="container">

        <div className="clube-bookora">

          <div className="clube-apresentacao">

            <span className="clube-etiqueta">
              COMUNIDADE DE LEITORES
            </span>

            <h2>
              Grandes histórias merecem ser compartilhadas.
            </h2>

            <p>
              Faça parte do Clube do Livro Bookora,
              descubra novas leituras e participe
              da nossa comunidade literária.
            </p>

            <div className="clube-contador">

              <strong>{membros.length}</strong>

              <span>Participantes do clube</span>

            </div>

          </div>

          <div className="clube-inscricao">

            <h3>Clube do Livro Bookora</h3>

            <p>Inscreva-se gratuitamente.</p>

            <form onSubmit={participar}>

              <label>
                Selecione seu perfil

                <select
                  value={usuarioId}
                  onChange={e => setUsuarioId(e.target.value)}
                  required
                >

                  <option value="">
                    Escolha um usuário
                  </option>

                  {usuarios.map(usuario => (
                    <option
                      key={usuario.id}
                      value={usuario.id}
                    >
                      {usuario.nome}
                    </option>
                  ))}

                </select>

              </label>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Participar do clube
              </button>

            </form>

            {mensagem && (
              <p className="mensagem-cadastro" role="status">
                {mensagem}
              </p>
            )}

          </div>

        </div>

        <h2 className="section-title clube-titulo-membros">
          Membros da comunidade
        </h2>

        <div className="usuarios-grid">

          {membros.map(membro => (

            <article
              className="usuario-card"
              key={membro.id}
            >

              <div className="usuario-avatar">
                {membro.nome.charAt(0).toUpperCase()}
              </div>

              <div className="usuario-dados">

                <h3>{membro.nome}</h3>

                <span className="usuario-status">
                  Membro do clube
                </span>

              </div>

            </article>

          ))}

        </div>

        {membros.length === 0 && (
          <p>Seja o primeiro participante do clube!</p>
        )}

      </div>

    </section>
  )
}

export default Clube