function Desafios({ devolvidos }) {

  const desafios = [
    { id: 1, nome: 'Primeira leitura', meta: 1, icone: '📖' },
    { id: 2, nome: 'Leitor dedicado', meta: 5, icone: '📚' },
    { id: 3, nome: 'Mestre dos livros', meta: 10, icone: '🏆' }
  ]

  return (
    <section id="desafios" className="section">

      <span className="eyebrow">
        Suas conquistas
      </span>

      <h2 className="section-title">
        Desafios de leitura
      </h2>

      <p>
        Complete suas metas e acompanhe seu progresso.
      </p>

      <div className="desafios-grid">

        {desafios.map(desafio => {

          const progresso = Math.min(
            (devolvidos / desafio.meta) * 100,
            100
          )

          const concluido = progresso === 100

          return (

            <article
              className={
                concluido
                  ? 'desafio-card desafio-concluido'
                  : 'desafio-card'
              }
              key={desafio.id}
            >

              <div className="desafio-icone">
                {desafio.icone}
              </div>

              <h3>{desafio.nome}</h3>

              <p>
                Meta: {desafio.meta} livro(s)
              </p>

              <div className="desafio-progresso">

                <div
                  className="desafio-barra"
                  role="progressbar"
                  aria-label={desafio.nome}
                  aria-valuenow={progresso}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >

                  <div
                    className="desafio-preenchimento"
                    style={{ width: `${progresso}%` }}
                  />

                </div>

                <div className="desafio-numeros">

                  <span>
                    {Math.min(devolvidos, desafio.meta)}
                    {' de '}
                    {desafio.meta} livros
                  </span>

                  <strong>
                    {Math.round(progresso)}%
                  </strong>

                </div>

              </div>

              <span className={
                concluido
                  ? 'desafio-status completo'
                  : 'desafio-status pendente'
              }>

                {concluido
                  ? '✓ Desafio concluído'
                  : 'Em andamento'}

              </span>

            </article>

          )
        })}

      </div>

    </section>
  )
}

export default Desafios