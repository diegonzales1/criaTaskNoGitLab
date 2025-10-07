const { defineConfig } = require('cypress');
const XLSX = require('xlsx');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        lerCenariosDeXlsx(caminho) {
          const workbook = XLSX.readFile(caminho);
          const worksheet = workbook.Sheets[workbook.SheetNames[0]];
          return XLSX.utils.sheet_to_json(worksheet); 
        },
      });
    },
  },
});
