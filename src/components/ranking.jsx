function Ranking({ usuarios, emprestimos }) {

  const ranking = usuarios.map(usuario => {

    const total = emprestimos.filter(
      item =>
        item.usuarioId === usuario.id &&
        item.devolvido
    ).length

    return {
      id: usuario.id,
      nome: usuario.nome,
      total: total
    }

  }).sort((a, b) => b.total - a.total)

  return (
    <section id="ranking" className="section">

      <span className="eyebrow">
        Comunidade Bookora
      </span>

      <h2 className="section-title">
        Ranking de leitores
      </h2>

      <p>
        Conheça os leitores com mais livros devolvidos.
      </p>

      <div className="ranking-bookora">

        <div className="ranking-cabecalho">

          <span>Posição e leitor</span>

          <span>Devoluções</span>

        </div>

        {ranking.map((usuario, index) => (

          <article
            className={`ranking-linha posicao-${index + 1}`}
            key={usuario.id}
          >

            <div className="ranking-leitor">

              <span className="ranking-numero">

                {index === 0 ? '🥇' :
                 index === 1 ? '🥈' :
                 index === 2 ? '🥉' :
                 `${index + 1}º`}

              </span>

              <div className="usuario-avatar">
                {usuario.nome.charAt(0).toUpperCase()}
              </div>

              <div className="ranking-identidade">

                <h3>{usuario.nome}</h3>

                <p>Leitor Bookora</p>

              </div>

            </div>

            <div className="ranking-pontos">

              <strong>{usuario.total}</strong>

              <span>livro(s)</span>

            </div>

          </article>

        ))}

        {ranking.length === 0 && (

          <div className="perfil-vazio">

            <p>Nenhum leitor cadastrado.</p>

          </div>

        )}

      </div>

    </section>
  )
}

export default Ranking