# 🔥 Pokédex React

<div align="center">

![Pokédex React](https://img.shields.io/badge/Pokédex-React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![PokéAPI](https://img.shields.io/badge/PokéAPI-FFCB05?style=for-the-badge&logo=pokemon&logoColor=white)

**Um projeto introdutório para aprender React consumindo a PokéAPI! 🎓**

[Demo ao Vivo](#-como-executar) • [Funcionalidades](#-funcionalidades) • [Tecnologias](#-tecnologias-utilizadas) • [Instalação](#-instalação)

</div>

---

## 🎯 Sobre o Projeto

A **Pokédex React** é um projeto introdutório para aprender React e consumo de APIs! 🎓

Criado como um exercício prático para explorar conceitos fundamentais do React, TypeScript e integração com APIs REST. Utilizando a [PokéAPI](https://pokeapi.co/) (que é gratuita e não precisa de autenticação - perfeita para estudos!), você pode buscar informações sobre Pokémons e ver como tudo funciona na prática.

**Objetivo**: Demonstrar na prática como consumir uma API externa em React de forma simples e divertida! 🚀

### ✨ O que você vai aprender

- 🔍 **Consumo de API**: Como fazer requisições HTTP com fetch
- 🎲 **Estados React**: useState para gerenciar dados e loading
- 📱 **Componentização**: Dividir a UI em componentes reutilizáveis
- ⚡ **TypeScript**: Tipagem para APIs externas
- 🎨 **CSS Moderno**: Gradientes, animações e responsividade
- 🔒 **Tratamento de Erros**: Como lidar com falhas de API

---

## 🚀 Funcionalidades

### 🔎 Sistema de Busca
- Busque por **nome** (ex: "pikachu", "charizard")
- Busque por **número** da Pokédex (ex: "25", "150")
- Sugestões de busca integradas
- Tratamento inteligente de erros

### 📊 Informações Detalhadas
- **Imagem oficial** em alta qualidade
- **Tipos** com cores específicas para cada elemento
- **Estatísticas base** com barras de progresso visuais
- **Altura e peso** em unidades métricas
- **Habilidades** do Pokémon
- **Número da Pokédex** formatado

### 🎨 Interface Visual
- **Gradientes dinâmicos** e animações CSS
- **Loading animado** em formato de Pokébola
- **Cores temáticas** baseadas nos tipos Pokémon
- **Responsividade completa** para mobile e desktop
- **Efeitos hover** e transições suaves

---

## 🛠 Tecnologias Utilizadas

<div align="center">

| Frontend | Desenvolvimento | API |
|----------|----------------|-----|
| ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) | ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white) | ![PokéAPI](https://img.shields.io/badge/PokéAPI-FFCB05?style=flat&logo=pokemon&logoColor=white) |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) | ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white) | ![REST API](https://img.shields.io/badge/REST-02569B?style=flat&logo=rest&logoColor=white) |
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat&logo=eslint&logoColor=white) | ![JSON](https://img.shields.io/badge/JSON-000000?style=flat&logo=json&logoColor=white) |

</div>

### 📦 Principais Dependências

```json
{
  "react": "^19.2.5",
  "react-dom": "^19.2.5",
  "typescript": "~6.0.2",
  "vite": "^8.0.10"
}
```

---

## 🚀 Instalação

### Pré-requisitos
- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**

### Passo a Passo

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/pokedex-react.git
   cd pokedex-react
   ```

2. **Instale as dependências**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Execute o projeto**
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

4. **Acesse a aplicação**
   ```
   http://localhost:5173
   ```

---

## 🎮 Como Usar

### 🔍 Buscando Pokémons

1. **Por Nome**: Digite o nome do Pokémon na barra de busca
   ```
   pikachu → Encontra o Pikachu (#025)
   charizard → Encontra o Charizard (#006)
   ```

2. **Por Número**: Digite o número da Pokédex
   ```
   25 → Encontra o Pikachu
   150 → Encontra o Mewtwo
   ```

3. **Aleatório**: Clique no botão "🎲 Pokémon Aleatório"

### 📱 Navegação
- **Desktop**: Interface completa com todas as funcionalidades
- **Mobile**: Layout otimizado para telas menores
- **Tablet**: Experiência adaptada para telas médias

---

## 📁 Estrutura do Projeto

```
PokemonApp/
├── src/
│   ├── components/           # Componentes React
│   │   ├── PokemonCard.tsx   # Card de exibição do Pokémon
│   │   ├── PokemonCard.css   # Estilos do card
│   │   ├── SearchBar.tsx     # Barra de busca
│   │   └── SearchBar.css     # Estilos da busca
│   ├── services/             # Serviços de API
│   │   └── pokemonService.ts # Integração com PokéAPI
│   ├── types/                # Definições TypeScript
│   │   └── pokemon.ts        # Interfaces dos dados
│   ├── assets/               # Recursos estáticos
│   ├── App.tsx               # Componente principal
│   ├── App.css               # Estilos globais
│   └── main.tsx              # Ponto de entrada
├── public/                   # Arquivos públicos
├── package.json              # Dependências do projeto
└── README.md                 # Este arquivo
```

---

## 🎨 Capturas de Tela

### 🏠 Tela Inicial
*Interface limpa e intuitiva com instruções claras*

### 🔍 Busca em Ação
*Sistema de busca responsivo com feedback visual*

### 📊 Detalhes do Pokémon
*Informações completas com design moderno*

### 📱 Versão Mobile
*Layout otimizado para dispositivos móveis*

---

## 🔮 Funcionalidades Futuras

- [ ] **Favoritos**: Sistema para salvar Pokémons favoritos
- [ ] **Comparação**: Comparar estatísticas entre Pokémons
- [ ] **Filtros Avançados**: Filtrar por tipo, geração, etc.
- [ ] **Pokédex Completa**: Lista paginada de todos os Pokémons
- [ ] **Evolução**: Visualizar cadeia evolutiva
- [ ] **Movimentos**: Listar ataques do Pokémon
- [ ] **Localização**: Onde encontrar cada Pokémon
- [ ] **Tema Escuro**: Alternância entre temas claro/escuro

---

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### 📋 Diretrizes
- Mantenha o código limpo e bem documentado
- Siga os padrões de TypeScript estabelecidos
- Teste suas mudanças antes de submeter
- Atualize a documentação se necessário

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 🙏 Agradecimentos

- **[PokéAPI](https://pokeapi.co/)** - Pela incrível API gratuita
- **[React Team](https://reactjs.org/)** - Pelo framework fantástico
- **[Vite](https://vitejs.dev/)** - Pela ferramenta de build ultrarrápida
- **[TypeScript](https://www.typescriptlang.org/)** - Pela tipagem que salva vidas

---

<div align="center">

**Feito com ❤️ e muito ☕**

[⬆ Voltar ao topo](#-pokédex-react)

</div>
