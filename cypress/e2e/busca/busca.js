import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import BuscaPage from './buscaPage';

/*Cenário 1: Buscar título existente retorna resultados*/
Given('que acesso a página inicial', () => {
  cy.visit('/');
});

When('pesquiso por {string} no campo de busca', (titulo) => {
  BuscaPage.fillSearchField(titulo);
  BuscaPage.submitSearch();
});

Then('deve aparecer ao menos 1 resultado de filme', () => {
  BuscaPage.verifySearchResults();
});

/*Cenário 2: Buscar termo inexistente informa ausência de resultados*/

Then('deve ser exibida uma indicação de nenhum resultado encontrado', () => {
  BuscaPage.verifyNoResultsMessage();
});