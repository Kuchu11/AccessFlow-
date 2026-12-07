# AccessFlow — O celular é o passe. 🚌

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## Sobre o projeto

O AccessFlow é uma plataforma de mobilidade urbana idealizada para transformar o smartphone em uma alternativa digital aos cartões físicos de transporte público.

A proposta surgiu durante minha graduação em Análise e Desenvolvimento de Sistemas na Universidade de Fortaleza (UNIFOR), no semestre 2026.2, a partir da ideia de simplificar a experiência dos passageiros e centralizar diferentes benefícios de transporte em uma única plataforma.

Após a conclusão do projeto acadêmico, desenvolvi individualmente esta versão demonstrativa e interativa, transformando os protótipos e requisitos definidos durante o semestre em interfaces funcionais utilizando React e JavaScript.

## Problema identificado

A utilização de diferentes cartões físicos de transporte pode dificultar a gestão dos benefícios, a realização de recargas e o acompanhamento das viagens pelos passageiros.

Além disso, a fragmentação das informações representa um desafio para o acompanhamento operacional e a fiscalização dos serviços de mobilidade urbana.

## Solução proposta

O AccessFlow propõe uma plataforma integrada que conecta três ambientes:

- Passageiro;
- Operadora de transporte;
- Órgão gestor de mobilidade.

A proposta central é permitir que o celular se torne a própria credencial de embarque, utilizando tecnologias como NFC e QR Code dinâmico.

## Funcionalidades

### Aplicativo do passageiro

- Carteira digital de transporte;
- Carteira Estudantil;
- Vale-Transporte;
- Bilhete Único;
- Passagens avulsas;
- Simulação de embarque por NFC;
- Geração dinâmica de QR Code;
- Compra de passagens;
- Recarga de créditos;
- Simulação de pagamento por Pix e cartão;
- Histórico de viagens e extrato;
- Cadastro de passageiros;
- Bloqueio e desbloqueio de passes;
- Solicitação de segunda via;
- Preferências e alertas de saldo baixo;
- Modo claro e escuro.

### Painel da operadora

- Indicadores de validações;
- Acompanhamento de embarques por linha;
- Filtros por NFC e QR Code;
- Gráficos de validações por hora;
- Consulta de recargas e repasses;
- Modo noturno.

### Painel do órgão gestor

- Indicadores de segurança;
- Auditoria de eventos;
- Classificação de ocorrências por severidade;
- Filtros por período, operadora e tipo de evento;
- Consulta de casos suspeitos;
- Exportação de relatórios em CSV;
- Relatórios regulatórios;
- Modo noturno.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React | Desenvolvimento das interfaces |
| JavaScript | Lógica e funcionalidades |
| Vite | Ambiente de desenvolvimento e build |
| CSS3 | Estilização e responsividade |
| React Router | Navegação entre páginas |
| Lucide React | Iconografia |
| Recharts | Gráficos e indicadores |
| QRCode React | Geração de QR Codes |
| LocalStorage | Persistência local dos dados |
| ESLint | Análise e qualidade do código |
| Git e GitHub | Controle de versionamento |

## Arquitetura do projeto

A aplicação foi organizada de forma modular, separando componentes, páginas, layouts, serviços, dados demonstrativos e estilos.

```text
src/
├── components/
├── data/
├── layouts/
├── pages/
├── services/
├── styles/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Práticas de desenvolvimento

- Componentização e reutilização de interfaces;
- Separação entre apresentação e lógica de negócio;
- Persistência de dados no navegador;
- Navegação entre diferentes ambientes;
- Desenvolvimento de interfaces responsivas;
- Carregamento de páginas sob demanda com Lazy Loading;
- Divisão do código com Code Splitting;
- Versionamento incremental com Conventional Commits;
- Validação de código com ESLint;
- Restauração dos dados demonstrativos.

## Executando o projeto localmente

Clone o repositório:

```bash
git clone https://github.com/Kuchu11/AccessFlow-.git
```

Acesse a pasta:

```bash
cd AccessFlow-
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
npm run dev
```

Acesse a página de apresentação:

http://localhost:5173/apresentacao

## Ambientes da aplicação

| Ambiente | Rota |
|---|---|
| Apresentação | /apresentacao |
| Passageiro | / |
| Operadora | /operadora |
| Recargas e repasse | /operadora/recargas |
| Órgão gestor | /gestor |
| Relatórios regulatórios | /gestor/relatorios |

## Documentação acadêmica original

A ideia do AccessFlow foi inicialmente estruturada durante o Projeto Aplicado de Desenvolvimento de Software da Universidade de Fortaleza.

A concepção e a documentação acadêmica foram desenvolvidas em equipe, abrangendo:

- Project Model Canvas;
- Visão e escopo do produto;
- Estratégia e modelo de negócio;
- Business Model Canvas;
- Value Proposition Canvas;
- Personas e mapas de empatia;
- Jornadas dos usuários;
- Roadmap do produto;
- Histórias de usuário e BDD;
- Priorização do backlog.

A documentação completa dessa etapa está disponível no repositório acadêmico original:

[AccessFlow — Documentação acadêmica](https://github.com/Suyane26/2026_2_PA1_AB_AcessFlow)

Este repositório, por sua vez, apresenta minha implementação individual da versão demonstrativa, desenvolvida a partir da proposta original e dos protótipos acadêmicos.

## Objetivo do desenvolvimento

O desenvolvimento desta versão teve como objetivo colocar em prática conhecimentos de engenharia de software, desenvolvimento front-end, experiência do usuário, arquitetura de aplicações e controle de versionamento.

Mais do que reproduzir interfaces, busquei transformar uma ideia de produto em uma experiência interativa, demonstrando como a solução poderia funcionar em diferentes contextos da mobilidade urbana.

## Aviso

Este projeto possui finalidade acadêmica e demonstrativa.

Os dados utilizados são fictícios e armazenados localmente no navegador. Não existe integração real com operadoras de transporte, instituições financeiras ou órgãos públicos.

As operações de embarque, NFC, pagamento, bloqueio remoto e validação de credenciais são simuladas.

## Autor

**Wesley Campelo**

Idealizador do AccessFlow e desenvolvedor desta versão demonstrativa.

Graduando em Análise e Desenvolvimento de Sistemas — Universidade de Fortaleza (UNIFOR).

[GitHub](https://github.com/Kuchu11)

---
## 🌐 Demonstração online

Explore o AccessFlow e conheça seus três ambientes interativos.

[![Acessar demonstração](https://img.shields.io/badge/Acessar_demonstração-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://accessflow-tau.vercel.app/apresentacao)

| Ambiente | Acesso |
|---|---|
| Passageiro | [Carteira digital](https://accessflow-tau.vercel.app/) |
| Operadora | [Painel operacional](https://accessflow-tau.vercel.app/operadora) |
| Órgão gestor | [Painel de auditoria](https://accessflow-tau.vercel.app/gestor) |

Não é necessário realizar cadastro ou instalar aplicativos para explorar a demonstração.

**AccessFlow — O celular é o passe.**