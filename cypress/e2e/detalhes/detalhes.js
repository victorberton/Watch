import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import detalhesPage from "./detalhesPage";

Given('que acesso a página inicial', () => {
  cy.visit('/');
});

When('pesquiso por {string} no campo de busca', (titulo) => {
  detalhesPage.fillSearchField(titulo);
  detalhesPage.submitSearch();
});

When('acesso o primeiro resultado de filme', () => {
  detalhesPage.accessMovie();
});

Then('devo visualizar a página de detalhes contendo título, sinopse e poster', () => {
  detalhesPage.movieDetail();
});