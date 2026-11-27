const acervo = [
  { id: 1, titulo: 'A Sombra do Vento', autor: 'Carlos Ruiz Zafón', genero: 'Mistério' },
  { id: 2, titulo: 'Circe', autor: 'Madeline Miller', genero: 'Fantasia' },
  { id: 3, titulo: 'Duna', autor: 'Frank Herbert', genero: 'Ficção Científica' },
  { id: 4, titulo: 'A Metamorfose', autor: 'Franz Kafka', genero: 'Clássicos' },
  { id: 5, titulo: 'Dom Casmurro', autor: 'Machado de Assis', genero: 'Clássicos' },

  { id: 101, titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', genero: 'Fantasia', isbn: '9780156012195' },
  { id: 102, titulo: '1984', autor: 'George Orwell', genero: 'Ficção', isbn: '9780451524935' },
  { id: 103, titulo: 'O Hobbit', autor: 'J. R. R. Tolkien', genero: 'Fantasia', isbn: '9780547928227' },
  { id: 104, titulo: 'Harry Potter e a Pedra Filosofal', autor: 'J. K. Rowling', genero: 'Fantasia', isbn: '9780747532699' },
  { id: 105, titulo: 'O Alquimista', autor: 'Paulo Coelho', genero: 'Ficção', isbn: '9780062315007' },
  { id: 106, titulo: 'Orgulho e Preconceito', autor: 'Jane Austen', genero: 'Romance', isbn: '9780141439518' },
  { id: 107, titulo: 'A Revolução dos Bichos', autor: 'George Orwell', genero: 'Clássicos', isbn: '9780451526342' },
  { id: 108, titulo: 'O Senhor dos Anéis', autor: 'J. R. R. Tolkien', genero: 'Fantasia', isbn: '9780544003415' },
  { id: 109, titulo: 'Extraordinário', autor: 'R. J. Palacio', genero: 'Ficção', isbn: '9780375869020' },
  { id: 110, titulo: 'A Biblioteca da Meia-Noite', autor: 'Matt Haig', genero: 'Ficção', isbn: '9780525559474' },
  { id: 111, titulo: 'O Ladrão de Raios', autor: 'Rick Riordan', genero: 'Fantasia', isbn: '9780786838653' },
  { id: 112, titulo: 'Jogos Vorazes', autor: 'Suzanne Collins', genero: 'Ficção Científica', isbn: '9780439023481' },
  { id: 113, titulo: 'O Código Da Vinci', autor: 'Dan Brown', genero: 'Mistério', isbn: '9780307474278' },
  { id: 114, titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', genero: 'Clássicos' },
  { id: 115, titulo: 'O Cortiço', autor: 'Aluísio Azevedo', genero: 'Clássicos' },
  { id: 116, titulo: 'Capitães da Areia', autor: 'Jorge Amado', genero: 'Clássicos' },
  { id: 117, titulo: 'Vidas Secas', autor: 'Graciliano Ramos', genero: 'Clássicos' },
  { id: 118, titulo: 'A Hora da Estrela', autor: 'Clarice Lispector', genero: 'Clássicos' },
  { id: 119, titulo: 'O Grande Gatsby', autor: 'F. Scott Fitzgerald', genero: 'Clássicos', isbn: '9780743273565' },
  { id: 120, titulo: 'O Diário de Anne Frank', autor: 'Anne Frank', genero: 'Biografia', isbn: '9780553296983' },
  { id: 121, titulo: 'Hábitos Atômicos', autor: 'James Clear', genero: 'Desenvolvimento Pessoal', isbn: '9780735211292' },
  { id: 122, titulo: 'O Poder do Hábito', autor: 'Charles Duhigg', genero: 'Desenvolvimento Pessoal', isbn: '9780812981605' },
  { id: 123, titulo: 'Perdido em Marte', autor: 'Andy Weir', genero: 'Ficção Científica', isbn: '9780553418026' },
  { id: 124, titulo: 'Frankenstein', autor: 'Mary Shelley', genero: 'Clássicos', isbn: '9780486282114' },
  { id: 125, titulo: 'Assassinato no Expresso do Oriente', autor: 'Agatha Christie', genero: 'Mistério', isbn: '9780062693662' }
]

export default acervo.map(livro => ({
  ...livro,
  disponivel: true
}))