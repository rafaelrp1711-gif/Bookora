import { useState } from 'react'

function Capa({ livro }) {

  const [erro, setErro] = useState(false)

  const capas = {
    'a sombra do vento': 'sombra.jpg',
    'circe': 'circe.jpg',
    'duna': 'duna.jpg',
    'a metamorfose': 'metamorfose.jpg',
    'dom casmurro': 'domcasmurro.jpg',
    'memórias póstumas de brás cubas': 'memorias.jpg',
    'o cortiço': 'cortico.jpg',
    'capitães da areia': 'capitaes.jpg',
    'vidas secas': 'vidassecas.jpg',
    'a hora da estrela': 'estrela.jpg'
  }

  const titulo = livro.titulo.trim().toLowerCase()

  let imagem = ''

  if (capas[titulo]) {

    imagem = `${import.meta.env.BASE_URL}assets/images/${capas[titulo]}`

  } else if (livro.isbn) {

    imagem = `https://covers.openlibrary.org/b/isbn/${livro.isbn}-L.jpg?default=false`

  }

  if (imagem && !erro) {

    return (
      <img
        className="catalogo-capa"
        src={imagem}
        alt={`Capa de ${livro.titulo}`}
        onError={() => setErro(true)}
      />
    )

  }

  return (
    <div className="capa-padrao">

      <span>BOOKORA</span>

      <h3>{livro.titulo}</h3>

      <p>{livro.autor}</p>

    </div>
  )

}

export default Capa