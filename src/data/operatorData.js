export const operatorIndicators = [
  {
    label: 'Validações hoje',
    value: '18.420',
    description: 'pelo AccessFlow'
  },
  {
    label: 'Sucesso na 1ª tentativa',
    value: '96%',
    description: 'meta: 90%'
  },
  {
    label: 'Tempo médio',
    value: '2,8 s',
    description: 'até o resultado'
  },
  {
    label: 'Validadas offline',
    value: '7%',
    description: 'sincronizadas depois'
  }
]

export const operatorLines = [
  { name: 'Parangaba – Unifor', nfc: 1928, qr: 482 },
  { name: 'Centro – Conjunto Ceará', nfc: 1744, qr: 436 },
  { name: 'Messejana – Papicu', nfc: 1568, qr: 392 },
  { name: 'Antônio Bezerra – Centro', nfc: 1392, qr: 348 },
  { name: 'Siqueira – Aldeota', nfc: 1216, qr: 304 },
  { name: 'Lagoa – Parangaba', nfc: 1048, qr: 262 }
]

export const hourlyValidations = [
  230, 1350, 1850, 1500, 850, 670, 650,
  760, 720, 590, 690, 900, 1600, 1850,
  1850, 1000, 650, 470, 240
].map((value, index) => {
  const hour = index + 5
  const peak = [7, 17, 18, 19].includes(hour)

  return {
    hour: String(hour),
    normal: peak ? null : value,
    peak: peak ? value : null
  }
})

export const operatorRecharges = [
  {
    name: 'Carteira Estudantil',
    quantity: 420,
    amount: 1260000
  },
  {
    name: 'Bilhete Único',
    quantity: 680,
    amount: 3400000
  },
  {
    name: 'Passagens avulsas',
    quantity: 350,
    amount: 378000
  }
]