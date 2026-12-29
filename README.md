# AccessFlow — O celular é o passe. 🚌

**Português (BR)** | [English](README.en.md)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## 🌐 Demonstração online

Explore o AccessFlow e conheça seus três ambientes interativos.

[![Acessar demonstração](https://img.shields.io/badge/Acessar_demonstração-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://accessflow-tau.vercel.app/apresentacao)

| Ambiente | Acesso |
|---|---|
| Passageiro | [Carteira digital](https://accessflow-tau.vercel.app/) |
| Operadora | [Painel operacional](https://accessflow-tau.vercel.app/operadora) |
| Órgão gestor | [Painel de auditoria](https://accessflow-tau.vercel.app/gestor) |

Não é necessário realizar cadastro ou instalar aplicativos para explorar a demonstração.

## Sobre o projeto

O AccessFlow é uma plataforma de mobilidade urbana idealizada para transformar o smartphone em uma alternativa digital aos cartões físicos de transporte público.

A proposta surgiu durante minha graduação em Análise e Desenvolvimento de Sistemas na Universidade de Fortaleza (UNIFOR), no semestre 2026.2, a partir da identificação de dificuldades enfrentadas diariamente por passageiros que dependem do transporte público, especialmente estudantes e trabalhadores.

Após a conclusão do projeto acadêmico, desenvolvi individualmente esta versão demonstrativa e interativa, transformando os protótipos e requisitos definidos durante o semestre em interfaces funcionais utilizando React e JavaScript.

## Problema identificado

A dependência de cartões físicos no transporte público gera dificuldades que impactam diretamente a rotina, a mobilidade e o orçamento dos passageiros.

Um dos principais problemas identificados é a demora na emissão da segunda via dos cartões de transporte em casos de perda, roubo, extravio ou danificação.

Durante o período de espera, que pode se prolongar por semanas ou até meses, estudantes e trabalhadores podem ficar impossibilitados de utilizar seus benefícios de transporte, sendo obrigados a custear suas passagens do próprio bolso para continuar frequentando instituições de ensino e locais de trabalho.

Além disso, outros desafios motivaram a concepção do AccessFlow:

- Burocracia e demora na solicitação e emissão da segunda via de cartões físicos;
- Prejuízos financeiros durante o período de indisponibilidade dos benefícios de transporte;
- Necessidade de utilizar diferentes cartões físicos para cada modalidade de benefício;
- Dependência de pontos físicos para determinadas operações de recarga;
- Dificuldade no acompanhamento de saldos, gastos e histórico de viagens;
- Risco de utilização indevida dos cartões em casos de perda ou roubo;
- Limitações de conectividade durante os deslocamentos;
- Dependência de processos manuais para determinadas operações de gestão de benefícios;
- Fragmentação das informações entre passageiros, operadoras e órgãos gestores.

Esses desafios evidenciam a necessidade de uma solução digital integrada que proporcione maior autonomia, praticidade, segurança e continuidade no acesso aos benefícios de transporte.

## Solução proposta

O AccessFlow propõe uma plataforma integrada que conecta três ambientes:

- Passageiro;
- Operadora de transporte;
- Órgão gestor de mobilidade.

A proposta central é permitir que o celular se torne a própria credencial de embarque, utilizando tecnologias como NFC e QR Code dinâmico.

Além de centralizar diferentes modalidades de transporte em uma única carteira digital, o AccessFlow busca reduzir a dependência de cartões físicos e simplificar processos de recarga, consulta de saldo, bloqueio e recuperação de credenciais.

Um dos principais diferenciais da proposta é a possibilidade de reemissão digital da credencial em casos de perda, roubo ou extravio, com a preservação dos saldos e benefícios associados ao usuário, reduzindo a necessidade de aguardar a fabricação e entrega de uma nova via física.

A concepção original também prevê alternativas de embarque sem conexão com a internet e a utilização de QR Code em dispositivos que não possuem tecnologia NFC, buscando ampliar a inclusão digital e a acessibilidade da solução.

Mais do que digitalizar cartões de transporte, o AccessFlow busca reduzir barreiras que dificultam o acesso diário à mobilidade urbana.

Nesta versão demonstrativa, esses conceitos são representados por interfaces interativas e operações simuladas.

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
| Vercel | Hospedagem e publicação da aplicação |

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
- Restauração dos dados demonstrativos;
- Publicação da aplicação em ambiente de produção;
- Configuração de roteamento para aplicações SPA na Vercel.

## Executando o projeto localmente

Pré-requisitos: Git, Node.js 24 LTS e npm. O ambiente foi validado com Node.js 24.24.0 e npm 11.21.3.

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
npm ci
```

Execute a aplicação:

```bash
npm run dev
```

Acesse a [apresentação local](http://localhost:5173/apresentacao). Se a porta padrão estiver ocupada, use a URL exibida pelo Vite.

Verifique o código e gere o build:

```bash
npm run lint
npm test
npm run build
npm run preview
```

O projeto não depende de backend, banco de dados remoto ou chaves de API para executar a demonstração.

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

Mais do que reproduzir interfaces, busquei transformar uma ideia de produto em uma experiência interativa, demonstrando como a tecnologia poderia contribuir para a redução de problemas reais enfrentados por usuários do transporte público.

O AccessFlow representa também meu interesse em desenvolver soluções tecnológicas que simplifiquem processos, reduzam burocracias e contribuam positivamente para a vida das pessoas.

## Aviso

Este projeto possui finalidade acadêmica e demonstrativa.

Os dados utilizados são fictícios e armazenados localmente no navegador. Não existe integração real com operadoras de transporte, instituições financeiras ou órgãos públicos.

As operações de embarque, NFC, pagamento, bloqueio remoto, recuperação de benefícios, reemissão de credenciais e validação de passagens são simuladas.

Os indicadores institucionais possuem caráter exclusivamente demonstrativo e não representam dados reais de mobilidade urbana.

## Como contribuir

Sugestões e correções são bem-vindas. Antes de abrir uma issue ou pull request, consulte o [guia de contribuição](CONTRIBUTING.md) e o [roadmap](ROADMAP.md). Utilize somente dados fictícios e preserve a identidade visual, as rotas e os fluxos existentes. Para relatar problemas de segurança, veja [SECURITY.md](SECURITY.md).

## Licença

A licença MIT está em avaliação; ainda não foi aplicada ao repositório. Até que uma licença seja publicada, esta documentação não concede direitos adicionais de uso ou redistribuição. As dependências, marcas e materiais de terceiros mantêm suas próprias condições. A documentação acadêmica original tem autoria compartilhada e está em repositório separado. Veja [Autoria e atribuições](ATTRIBUTION.md).

## Autor

**Wesley Campelo**

Desenvolvedor e mantenedor desta versão demonstrativa individual, baseada na concepção acadêmica desenvolvida em equipe.

Graduando em Análise e Desenvolvimento de Sistemas — Universidade de Fortaleza (UNIFOR).

[GitHub](https://github.com/Kuchu11)

---

**AccessFlow — O celular é o passe.**
