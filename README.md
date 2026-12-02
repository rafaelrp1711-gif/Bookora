
# 📚 Bookora — Sistema de Gestão de Biblioteca

## Acesse o projeto

A Bookora está disponível online através da Vercel.

- Site: https://bookora-bice.vercel.app/
- GitHub: https://github.com/rafaelrp1711-gif/Bookora

Hospedagem: Vercel

## Sobre o projeto

A Bookora é uma aplicação web desenvolvida para auxiliar no gerenciamento de uma biblioteca digital.

O projeto foi desenvolvido como atividade do curso de Desenvolvimento de Sistemas do SENAI Morvan Figueiredo, utilizando React e JavaScript.

A aplicação permite cadastrar livros e usuários, controlar empréstimos e devoluções, pesquisar títulos e consultar a disponibilidade do acervo.

## Objetivo

Desenvolver um sistema funcional, intuitivo e responsivo, aplicando os conhecimentos adquiridos durante o curso de Desenvolvimento de Sistemas.

## Funcionalidades

- Cadastro de livros.
- Cadastro de usuários.
- Controle de empréstimos.
- Controle de devoluções.
- Pesquisa por título e autor.
- Identificação de livros disponíveis.
- Acervo inicial com 30 livros.
- Capas dos livros.
- Categorias literárias.
- Filtros por gênero e disponibilidade.
- Recomendações de leitura.
- Livros mais populares.
- Clube do Livro.
- Perfil de usuário.
- Histórico de empréstimos.
- Desafios de leitura.
- Ranking de leitores.
- Armazenamento local dos dados.
- Interface responsiva.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- React
- React Router
- Vite
- LocalStorage
- Open Library Covers API

## Conceitos aplicados

- Componentização.
- Props.
- Hooks useState e useEffect.
- Gerenciamento de estados.
- Manipulação de arrays e objetos.
- Funções tradicionais e arrow functions.
- Métodos map, filter, find e some.
- Estruturas condicionais.
- Eventos e formulários.
- Template literals.
- Desestruturação.
- Validação de dados.
- Navegação entre páginas.
- Persistência de dados.

## Estrutura do projeto

```text
livraria/
├── public/
│   └── assets/
│       └── images/
├── src/
│   ├── components/
│   │   ├── capa.jsx
│   │   ├── categorias.jsx
│   │   ├── clube.jsx
│   │   ├── desafios.jsx
│   │   ├── emprestimos.jsx
│   │   ├── footer.jsx
│   │   ├── header.jsx
│   │   ├── hero.jsx
│   │   ├── lancamentos.jsx
│   │   ├── livros.jsx
│   │   ├── populares.jsx
│   │   ├── ranking.jsx
│   │   ├── recomendacoes.jsx
│   │   └── usuarios.jsx
│   ├── dados/
│   │   └── acervo.js
│   ├── pages/
│   │   ├── livro.jsx
│   │   └── perfil.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Como executar o projeto

### Pré-requisitos

- Node.js
- NPM

### Instalação das dependências

```bash
npm install
```

### Executar em ambiente de desenvolvimento

```bash
npm run dev
```

Acesse:

http://localhost:5173/

### Gerar a versão de produção

```bash
npm run build
```

### Visualizar a versão de produção

```bash
npm run preview
```

## Armazenamento de dados

O projeto não utiliza banco de dados.

Os dados são armazenados no LocalStorage do navegador, permitindo manter os registros mesmo após atualizar ou fechar a página.

Cada navegador possui seus próprios registros.

O perfil de usuário não utiliza autenticação real.

As capas externas dependem de conexão com a internet.

## Testes realizados

- Cadastro de livros.
- Cadastro de usuários.
- Controle de empréstimos.
- Controle de devoluções.
- Pesquisa de livros.
- Filtros por gênero e disponibilidade.
- Validação de formulários.
- Persistência de dados.
- Navegação entre páginas.
- Responsividade.
- Compilação do projeto.
- Execução da versão de produção.

## Metodologia de desenvolvimento

O projeto foi organizado utilizando a metodologia Kanban, permitindo dividir as atividades, acompanhar o progresso e organizar as etapas de desenvolvimento.

## Equipe

- Nome do integrante 1
- Nome do integrante 2
- Nome do integrante 3

## Instituição

SENAI Morvan Figueiredo

Curso: Desenvolvimento de Sistemas

## Status do projeto

Desenvolvimento concluído. Em preparação para publicação.

---

Bookora — Sua próxima história começa aqui.
## Estratégia de versionamento

O projeto Bookora utiliza Git e GitHub para o controle de versões.

- main: versão oficial e estável do sistema.
- develop: integração e testes das alterações.
- feature: desenvolvimento de funcionalidades e melhorias.

As alterações são integradas por meio de Pull Requests.

## Status do projeto

Desenvolvimento concluído, testado e publicado.

Todas as funcionalidades principais foram implementadas
e testadas no ambiente local e no ambiente de produção.