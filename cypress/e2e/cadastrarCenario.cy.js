const cadastroCard = require('../fixtures/cadastroCard.json');
const cenarioTaks = require('../fixtures/cenarioTask.json');
const cenarioDescricao = require('../fixtures/cenarioDescricao.json');
const labelCenario = require('../fixtures/cenarioLabel.json');

describe('Cadastro de Cenário em lote via XLSX', () => {
  it('Deve cadastrar cenários do arquivo xlsx', () => {
    // Seta o nome do Card da Funcionalidade (pai)
    cadastroCard.variables.input.title = `Funcionalidade: Validar registro de fundos Classe Única com Subclasse de Categoria CVM OFFSHORE`;
    // Seta o ID da Label do Card da Funcionalidade
    cadastroCard.variables.input.labelIds = [
      'gid://gitlab/GroupLabel/10221', // fundos-estruturados
      'gid://gitlab/ProjectLabel/12157', // classe-unica-com-subclasse
      'gid://gitlab/ProjectLabel/10361', // ct-pendente
      'gid://gitlab/GroupLabel/11168', //fip
    ];

    // Criar Card da Funcionalidade
    cy.cadastrarCenario(cadastroCard).then((response) => {
      const fullId = response.body.data.createIssuable.issuable.id;
      const match = fullId.match(/Issue\/(\d+)/);
      const funcionalidadeId = match ? match[1] : null;

      cy.log('Funcionalidade criada');

      // Lê o arquivo xlsx via task personalizada
      cy.task('lerCenariosDeXlsx', 'cypress/fixtures/cenarios.xlsx').then(
        (cenarios) => {
          cenarios.reverse().forEach((cenario) => {
            // Seta o nome do Card do Cenário
            cenarioTaks.variables.input.title = cenario.Cenario;
            // Seta o ID do Card da Funcionalidade como pai do Card do Cenário
            cenarioTaks.variables.input.hierarchyWidget.parentId = `gid://gitlab/WorkItem/${funcionalidadeId}`;

            // Cria task/Card do Cenário
            cy.cadastrarCenario(JSON.parse(JSON.stringify(cenarioTaks))).then(
              (response) => {
                cy.log('Cenário criado');

                const fullId = response.body.data.workItemCreate.workItem.id;
                const match = fullId.match(/WorkItem\/(\d+)/);
                const cenarioId = match ? match[1] : null;

                // Seta descrição do cenário
                cenarioDescricao.variables.input.descriptionWidget.description =
                  cenario.Descricao;
                cenarioDescricao.variables.input.id = `gid://gitlab/WorkItem/${cenarioId}`;

                cy.cadastrarCenario(
                  JSON.parse(JSON.stringify(cenarioDescricao)),
                ).then(() => {
                  cy.log('Steps do cenário atualizado');
                  // Seta labels do cenário (separadas por vírgula)
                  labelCenario.variables.input.id = `gid://gitlab/WorkItem/${cenarioId}`;
                  cy.adicionaLabel(cenario.Labels).then((arrayLabels) => {
                    labelCenario.variables.input.labelsWidget.addLabelIds =
                      arrayLabels;

                    cy.cadastrarCenario(
                      JSON.parse(JSON.stringify(labelCenario)),
                    ).then((response) => {
                      console.log('response', response);
                      cy.log('Labels do cenário atualizado');
                    });
                  });
                });
              },
            );
          });
        },
      );
    });
  });
});
