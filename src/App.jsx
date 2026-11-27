import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Header from './components/header.jsx'
import Hero from './components/hero.jsx'
import Categorias from './components/categorias.jsx'
import Livros from './components/livros.jsx'
import Usuarios from './components/usuarios.jsx'
import Emprestimos from './components/emprestimos.jsx'
import Footer from './components/footer.jsx'
import Lancamentos from './components/lancamentos.jsx'
import Populares from './components/populares.jsx'
import Recomendacoes from './components/recomendacoes.jsx'
import Clube from './components/clube.jsx'

import Livro from './pages/livro.jsx'
import Perfil from './pages/perfil.jsx'

import acervo from './dados/acervo.js'

function App() {

  const location = useLocation()

  const [pesquisa, setPesquisa] = useState('')

  const [livros, setLivros] = useState(() => {

    const livrosSalvos = JSON.parse(
      localStorage.getItem('bookora_livros') || '[]'
    )

    const normalizar = texto =>
      texto.trim().toLowerCase().replace(/\s+/g, ' ')

    const generosAntigos = {
      'a sombra do vento': 'Mistério',
      'circe': 'Fantasia',
      'duna': 'Ficção Científica',
      'a metamorfose': 'Clássicos',
      'dom casmurro': 'Clássicos'
    }

    const livrosAtualizados = livrosSalvos.map(livro => ({

      ...livro,

      genero: livro.genero ||
        generosAntigos[normalizar(livro.titulo)] ||
        'Outros'

    }))

    const novosLivros = acervo.filter(livro =>

      !livrosAtualizados.some(item =>

        item.id === livro.id ||

        (
          normalizar(item.titulo) === normalizar(livro.titulo) &&
          normalizar(item.autor) === normalizar(livro.autor)
        )

      )

    )

    return [...livrosAtualizados, ...novosLivros]

  })

  const [usuarios, setUsuarios] = useState(() => {

    return JSON.parse(
      localStorage.getItem('bookora_usuarios') || '[]'
    )

  })

  const [emprestimos, setEmprestimos] = useState(() => {

    return JSON.parse(
      localStorage.getItem('bookora_emprestimos') || '[]'
    )

  })

  useEffect(() => {

    localStorage.setItem(
      'bookora_livros',
      JSON.stringify(livros)
    )

  }, [livros])

  useEffect(() => {

    localStorage.setItem(
      'bookora_usuarios',
      JSON.stringify(usuarios)
    )

  }, [usuarios])

  useEffect(() => {

    localStorage.setItem(
      'bookora_emprestimos',
      JSON.stringify(emprestimos)
    )

  }, [emprestimos])

  useEffect(() => {

    if (location.hash) {

      const id = location.hash.substring(1)

      const elemento = document.getElementById(id)

      if (elemento) {

        elemento.scrollIntoView({
          behavior: 'smooth'
        })

      }

    } else {

      window.scrollTo(0, 0)

    }

  }, [location])

  return (

    <>

      <Header
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
      />

      <Routes>

        <Route path="/" element={

          <>

            <Hero />

            <Categorias livros={livros} />

            <Lancamentos livros={livros} />

            <Populares
              livros={livros}
              emprestimos={emprestimos}
            />

            <Recomendacoes livros={livros} />

            <Livros
              livros={livros}
              setLivros={setLivros}
              pesquisa={pesquisa}
              setPesquisa={setPesquisa}
            />

            <Usuarios
              usuarios={usuarios}
              setUsuarios={setUsuarios}
            />

            <Emprestimos
              livros={livros}
              setLivros={setLivros}
              usuarios={usuarios}
              emprestimos={emprestimos}
              setEmprestimos={setEmprestimos}
            />

            <Clube usuarios={usuarios} />

          </>

        } />

        <Route path="/livros" element={

          <Livro
            livros={livros}
            setLivros={setLivros}
            pesquisa={pesquisa}
            setPesquisa={setPesquisa}
            emprestimos={emprestimos}
          />

        } />

        <Route path="/perfil" element={

          <Perfil
            usuarios={usuarios}
            emprestimos={emprestimos}
          />

        } />

      </Routes>

      <Footer />

    </>

  )

}

export default App