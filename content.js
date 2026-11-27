window.IDEIA_CONTENT = {
  tribes: [
    { code: 'OES' },
    { code: 'GEDIA' },
    { code: 'ID', name: 'Inteligência de Dados' },
    { code: 'IA', name: 'Inteligência Artificial' },
  ],
  disciplines: [
    {
      name: 'Desenvolvimento de plataformas',
      rows: [
        ['Plataforma LYNN Data', ['ID'], ['ID']],
        ['Plataforma LYNN Foundation', ['IA'], ['IA']],
        ['Plataforma LYNN Garden', ['GEDIA'], ['IA']],
      ],
    },
    {
      name: 'Suporte interno a engenharias e projetos',
      rows: [
        ['Plataforma LYNN Data', ['ID'], ['GEDIA']],
        ['Plataforma LYNN Foundation', ['IA'], ['GEDIA']],
        ['Plataforma LYNN Garden', ['GEDIA'], ['GEDIA']],
      ],
    },
    { name: 'Customer Success', before: ['n/a'], after: ['OES'] },
    { name: 'Pesquisa & Desenvolvimento (“Lab”)', before: ['ID', 'IA'], after: ['ID'] },
    {
      name: 'Governança / Privacidade',
      rows: [
        ['Privacy', ['GEDIA'], ['GEDIA']],
        ['ATIA', ['GEDIA'], ['GEDIA']],
        ['Guardrails / red team', ['GEDIA'], ['GEDIA']],
      ],
    },
    {
      name: 'Produto',
      rows: [
        ['Studio', ['n/a'], ['IA']],
        ['Data', ['n/a'], ['IA']],
        ['Garden', ['GEDIA'], ['IA']],
      ],
    },
    {
      name: 'Ecossistema',
      rows: [
        ['Parceiros', ['Distribuído'], ['TBD']],
        ['Targets M&A', ['Distribuído'], ['TBD']],
        ['Franquias', ['Distribuído'], ['TBD']],
      ],
    },
  ],
  transfers: [
    {
      from: 'GEDIA',
      to: 'IA',
      people: ['Alestan', 'Gleison', 'Felipe', 'João', 'Marcio'],
      arrivals: { count: 2, date: '02/12' },
    },
    {
      from: 'IA',
      to: 'ID',
      people: ['Jean', 'Rodrigo', 'Bruno', 'Phill'],
    },
    {
      from: 'ID',
      to: 'GEDIA',
      people: ['Furtado', 'Isabela', 'Rafael Salgueiro', 'Viviane', 'Guilherme', 'José', 'Gustavo', 'Sandro'],
    },
  ],
};
