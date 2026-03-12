import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import AutenticacaoPage from './autenticacaoPage';

/*Cenário 1: Acessar tela de login*/
Given('que acesso a página de login', () => {
  cy.visit('/login');
});

When ('faço login com as credenciais {string} {string}', (usuario, senha) => {
  cy.login(usuario, senha)
})

Then('devo visualizar o estado autenticado ex: avatar menu da conta', () => {
  AutenticacaoPage.avatarMenuValidate()
});

/*Cenário 2: Login inválido apresenta mensagem de erro*/

Then('devo visualizar uma mensagem de erro de autenticação', () => {

  const mensagensErro = [
    'There was a problem',
    "We couldn't find your username.",
    "remaining login attempts"
  ]

  mensagensErro.forEach((mensagem) => {
    cy.contains(mensagem).should('be.visible')
  })

  cy.contains(/\d+ remaining login attempts/)
    .should('be.visible')

  cy.destacar('.carton');
  cy.screenshotComData('errorMessage', ['login']);
})
