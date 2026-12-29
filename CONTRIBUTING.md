# Contribuindo com o AccessFlow | Contributing

O AccessFlow é uma demonstração acadêmica de mobilidade urbana. Contribuições de código, documentação, testes, acessibilidade e traduções são bem-vindas. Não compartilhe dados reais de passageiros, credenciais ou informações de pagamento.

## Português (BR)
1. Consulte o [roadmap](ROADMAP.md) e as issues existentes. Para mudanças de funcionalidade ou layout, abra uma discussão antes de implementar.
2. Faça fork e clone a sua cópia; instale Node.js 24 LTS e execute `npm ci`.
3. Crie uma branch específica (ex.: `fix/saldo-demo`). Faça alterações pequenas, mantenha o padrão de React/JavaScript/CSS e preserve a identidade visual e as funcionalidades.
4. Rode `npm run lint`, `npm test` e `npm run build`. Descreva os fluxos testados, incluindo temas, telas móveis e estado persistido quando pertinente.
5. Use commits claros, de preferência Conventional Commits em português ou inglês; adicione apenas arquivos da mudança (`git add caminho/do/arquivo`).
6. Abra um pull request para `main`: contexto, alterações, testes, capturas sem dados pessoais quando aplicável, e vínculo com a issue. O mantenedor revisa antes do merge.

Ao reportar bugs: informe versão ou commit, navegador, sistema, rota, passos de reprodução, comportamento esperado e observado. Não publique vulnerabilidades exploráveis; consulte [SECURITY.md](SECURITY.md).

Seja respeitoso, dê feedback construtivo e respeite a autoria. Envie somente contribuições de sua autoria ou que você tem direito de licenciar. A licença MIT está em avaliação; até sua publicação, priorize sugestões/issues e confirme os termos com o mantenedor antes de enviar código.

## English
Check the [roadmap](ROADMAP.md) and existing issues. Discuss feature or visual changes before implementation. Fork and clone your copy, use Node.js 24 LTS, run `npm ci`, and create a focused branch. Follow the existing React/JavaScript/CSS conventions; preserve the UI identity and flows. Run `npm run lint`, `npm test` and `npm run build`, document manual checks, use clear commits, and open a PR against `main` with context, test evidence and a related issue. Report bugs with version, browser, route, reproduction steps, expected and actual behavior. Never publish sensitive data or exploitable security details. Follow [SECURITY.md](SECURITY.md). Be respectful and submit only work you are entitled to license. The MIT License is under review; until it is published, prioritize suggestions/issues and confirm contribution terms with the maintainer before submitting code.
