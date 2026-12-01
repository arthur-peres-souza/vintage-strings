# Vintage Strings

Loja virtual fictícia de instrumentos musicais e acessórios, criada como projeto final da disciplina Desenvolvimento de Interfaces (2/2026).

Site publicado: https://arthur-peres-souza.github.io/vintage-strings/

## Objetivo

Aplicar conceitos de HTML, CSS, JavaScript, UI/UX, acessibilidade, branding e psicologia das cores no desenvolvimento de uma interface responsiva e fácil de usar.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Git e GitHub (versionamento e publicação no GitHub Pages)

## Estrutura do projeto

```
vintage-strings/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/                 fotos dos produtos
├── produtos/            uma página para cada produto (11 no total)
├── index.html           página inicial
├── login.html           página de login
└── README.md
```

## Funcionalidades

- Menu de navegação e banner principal
- Carrossel de destaques com setas e botão de pausar
- Campo de busca que filtra os produtos
- Abas para alternar entre Instrumentos e Acessórios
- Cards com foto, modelo e descrição de cada produto
- Página própria para cada produto, com especificações
- Botão "Voltar para a loja" que retorna ao ponto da página onde o usuário estava
- Formulário de contato
- Página de login
- Painel de acessibilidade com aumento e diminuição da fonte e modo claro/escuro
- Rodapé informativo

## Produtos

| Instrumentos | Acessórios |
|---|---|
| Guitarra Tagima T640 Super BK | Palhetas Alice (kit com 50) |
| Violão Takamine GD12CE NS | Correia Aslan Music SF 309 Retro |
| Baixo Squier Classic Vibe 70s Jazz | Cordas Ernie Ball Regular Slinky 010-046 |
| Teclado Yamaha PSR-SX600 | Pedaleira Boss GX-100 |
| Bateria Pearl Roadshow | Baquetas Liverpool Classic Series 5B |
| | Amplificador Fender Champion II 25 |

## Paleta de cores

| Cor | Código | Uso |
|---|---|---|
| Roxo | #7C3AED | Identidade visual, banner e botões |
| Preto azulado | #111827 | Cabeçalho, rodapé e modo escuro |
| Cinza claro | #F3F4F6 | Fundo das seções |
| Laranja | #F59E0B | Botões de chamada para ação |
| Branco | #FFFFFF | Cards e textos sobre fundo escuro |

## Acessibilidade

- Contraste de cores analisado com base nas diretrizes WCAG, com correção do modo escuro (títulos dos cards, campos e placeholders)
- Campos de formulário com `label`
- Botões com `aria-label`
- Imagens com texto alternativo (`alt`)
- Carrossel com botão para pausar
- Tamanho da fonte ajustável
- Modo escuro
- Retorno à posição da página ao sair de um produto

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta no Visual Studio Code.
3. Abra o `index.html` com a extensão Live Server.

## Autor

Arthur Peres França Souza
