# Roadmap | Roteiro de evolução

O AccessFlow continuará sendo uma demonstração acadêmica pública em preparação para código aberto. Este roteiro indica prioridades propostas, não prazos ou funcionalidades garantidas.

## 0.1 — Base demonstrativa confiável
- [x] Recuperar dados locais inválidos sem quebrar a carteira.
- [x] Validar quantidades e saldos persistidos: inteiros seguros não negativos; valores monetários em centavos, viagens estudantis limitadas ao benefício demonstrativo.
- [x] Usar domínio reservado de exemplo nas credenciais fictícias e explicar que o login é simulado.
- [x] Adicionar testes automatizados para embarque, recarga, compra/consumo de passagens, bloqueio e reset.
- [x] Adicionar configuração de CI para lint/build/testes (execução no GitHub pendente).
- [ ] Homologar todos os fluxos de interface e revisar navegação por teclado, foco, contraste e rótulos em temas claro/escuro.

## 0.2 — Onboarding e documentação
- [ ] Documentar arquitetura dos serviços de LocalStorage e modelos dos dados fictícios.
- [ ] Aperfeiçoar a acessibilidade de gráficos, tabelas e relatórios.
- [ ] Tornar os exemplos e textos da interface mais claros e considerar internacionalização sem alterar a identidade.
- [ ] Revisar a exportação CSV para prevenir interpretação de fórmulas caso dados externos sejam incorporados futuramente.

## Visão futura (exploratória)
- Avaliar uma prova de conceito com serviço de dados isolado e autenticação real, sem usar dados reais.
- Estudar validação de credenciais e conectividade offline em ambiente de teste.
- Qualquer integração com operadoras, órgãos públicos, pagamentos ou dados pessoais exigirá análise de segurança, privacidade, viabilidade e autorização próprias.

## English
0.1 focuses on robust demo storage, safe fictional credentials, automated tests, CI and accessibility. 0.2 focuses on onboarding, service/data documentation, accessible dashboards and optional UI internationalization. Real backend, offline validation or transit/payment integrations are exploratory only and require separate authorization and security/privacy work.
