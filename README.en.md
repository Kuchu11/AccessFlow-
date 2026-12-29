# AccessFlow — Your phone is your transit pass. 🚌

[Português (BR)](README.md) | **English**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## Online demo

[Project presentation](https://accessflow-tau.vercel.app/apresentacao)

| Environment | Link |
|---|---|
| Passenger | [Digital wallet](https://accessflow-tau.vercel.app/) |
| Transit operator | [Operations dashboard](https://accessflow-tau.vercel.app/operadora) |
| Public transport authority | [Audit dashboard](https://accessflow-tau.vercel.app/gestor) |

No sign-up or installation is required to explore the demo.

## About the project

AccessFlow is an academic urban-mobility prototype designed to explore how a smartphone could serve as an alternative to physical public transit cards. The original concept was developed in a team during the 2026.2 semester of the Systems Analysis and Development degree at the University of Fortaleza (Unifor), Brazil. This repository contains Wesley Campelo's independently implemented interactive demo.

The concept addresses replacement delays after lost or stolen cards, the inconvenience of multiple cards, limited balance visibility and recharge options, uneven connectivity, and fragmented information across passengers, operators and public authorities. A digital wallet and simulated NFC/QR credentials illustrate a possible alternative. The original concept considers offline access, but **this demo does not implement a real offline fare-validation system, NFC reader, or payment integration**.

## Features

### Passenger
- Digital wallet with simulated student, employee transport and single-fare passes.
- Simulated NFC boarding and QR code generation.
- Individual ticket purchases and credit top-ups, with simulated Pix and card payment.
- Trip and transaction history; simulated passenger registration.
- Pass blocking, unblocking, replacement requests and low-balance preferences.
- Light and dark theme.

### Transit operator
- Validation metrics and boarding by transit line.
- NFC/QR filters and hourly validation charts.
- Recharge and settlement views, with dark theme.

### Public transport authority
- Demo security metrics, event audit and severity classification.
- Date, operator and event filters; suspicious-event views.
- CSV audit exports and regulatory reports, with dark theme.

## Technology and architecture

React, JavaScript, Vite, CSS, React Router, Lucide React, Recharts and QRCode React. LocalStorage persists demo state; ESLint checks code quality. Vercel serves the SPA. Pages are lazy-loaded and code-split.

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

## Getting started

Requirements: Git, Node.js 24 LTS and npm. Verified environment: Node.js 24.24.0 and npm 11.21.3.

```bash
git clone https://github.com/Kuchu11/AccessFlow-.git
cd AccessFlow-
npm ci
npm run dev
```

Open [http://localhost:5173/apresentacao](http://localhost:5173/apresentacao) (use the URL printed by Vite if the port differs).

```bash
npm run lint
npm test
npm run build
npm run preview
```

No API credentials or server-side database are needed. The build output is `dist/`.

| Route | Environment |
|---|---|
| /apresentacao | Project presentation |
| / | Passenger wallet |
| /viagens | Trip history |
| /recarga | Credit top-up |
| /passagens | Individual tickets |
| /cadastro | Simulated registration |
| /bloqueio | Card blocking |
| /segunda-via | Replacement request |
| /operadora | Operator dashboard |
| /operadora/recargas | Top-ups and settlements |
| /gestor | Authority dashboard |
| /gestor/relatorios | Regulatory reports |

## Academic origin

The team developed the original product vision, requirements, business models, personas, user journeys, roadmap and BDD-style user stories. See the [original academic documentation](https://github.com/Suyane26/2026_2_PA1_AB_AcessFlow). This repository is a separate implementation of that concept; it is not a claim of exclusive authorship of the academic proposal.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md), [ROADMAP.md](ROADMAP.md) and [SECURITY.md](SECURITY.md). Use fictional data only. Keep the existing visual identity and user flows unless a proposed change has been discussed and agreed.

## Important limitations

This is an educational demonstration, not a production transit or payment system. Data is fictional and stored in the browser. No real account authentication, payments, transit credentials, NFC transactions, government/operator integration, or live institutional metrics. Do not enter real customer, identity or payment information. Use the demo reset option to clear AccessFlow's local state.

## License

The MIT License is under review and has not been applied to the repository yet. Until a license is published, this documentation grants no additional rights to use or redistribute the code. Third-party dependencies, materials and trademarks retain their own terms. The original academic materials are team-authored and maintained separately. See [Authorship and attribution](ATTRIBUTION.md).

## Maintainer

Wesley Campelo — Systems Analysis and Development student at Unifor, Brazil; developer and maintainer of this individual demo. [GitHub profile](https://github.com/Kuchu11).

**AccessFlow — Your phone is your transit pass.**
