class AutenticacaoPage {

  avatarMenuValidate() {
    cy.destacar('a[href="/u/vbteste"]')

    cy.get('a[aria-label="Perfil e definições"]')
      .click()
      .trigger('mouseover')

    cy.wait(500)

    cy.destacar('a[href="/u/vbteste"]')
    cy.screenshotComData('avatarMenu', ['login']);
  }
}

export default new AutenticacaoPage();