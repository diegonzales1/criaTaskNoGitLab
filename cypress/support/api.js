const TOKEN =
  'Bearer TOKEN';

Cypress.Commands.add('cadastrarCenario', function ( body ) {
  cy.request({
    method: 'POST',
    url: `https://br-sao.git.cloud.ibm.com/api/graphql`,
    headers: { Authorization: TOKEN },
    body,
    failOnStatusCode: false,
  });
});
