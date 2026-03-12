class DetalhesPage {

  fillSearchField(titulo) {
    cy.get('a[aria-label="Search"]').first().click()
    cy.get('#search_v4').type(titulo);
  }

  submitSearch(){
    cy.get('#search_v4').type('{enter}');
  }

  accessMovie() {
    cy.get('.results .card.v4.tight a.result')
      .first()
      .click();
  }

  movieDetail(){
    cy.destacar('a[href="/movie/27205-inception"]');
    cy.destacar('span[class="tag release_date"]');
    cy.destacar('.header_info');
    cy.destacar('.poster');

    cy.screenshotComData('movieDataValidation.png', ['detalhes']);
  }
}

export default new DetalhesPage();