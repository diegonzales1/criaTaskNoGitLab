// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';
import './api';

Cypress.Commands.add('adicionaLabel', (label) => {
  const labelMap = {
    'fundos-estruturados': 'gid://gitlab/GroupLabel/10221',
    'ct-pendente': 'gid://gitlab/ProjectLabel/10361',
    'categoria-cvm-fii': 'gid://gitlab/ProjectLabel/11036',
    'salvar': 'gid://gitlab/ProjectLabel/11037',
    'finalizar': 'gid://gitlab/GroupLabel/9728',
    'categoria-cvm-fip': 'gid://gitlab/GroupLabel/11154',
    'categoria-cvm-fidc': 'gid://gitlab/GroupLabel/11156',
    'categoria-cvm-etf': 'gid://gitlab/GroupLabel/11167',
    'categoria-cvm-offshore': 'gid://gitlab/GroupLabel/11168',
    'categoria-cvm-fiagro': 'gid://gitlab/GroupLabel/11169',
    'classe-unica-com-subclasse': 'gid://gitlab/ProjectLabel/12157',
    'classe-única-sem-subclasse': 'gid://gitlab/GroupLabel/9766',
  };

  if (!label) return [];

  return label
    .split(',')
    .map(l => l.trim().replace(/^"+|"+$/g, ''))
    .map(l => labelMap[l])
    .filter(Boolean);
});

