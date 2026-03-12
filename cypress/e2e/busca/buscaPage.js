class BuscaPage {

  fillSearchField(titulo) {
    cy.get('a[aria-label="Search"]').first().click()
    cy.destacar('a[aria-label="Search"]');
    cy.screenshotComData('searchField.png', ['search']);

    cy.get('#search_v4').type(titulo);
    cy.destacar('.search_bar');
    cy.screenshotComData('searchFieldFilledIn.png', ['search']);
  }

  submitSearch(){
    cy.get('#search_v4').type('{enter}');
  }

  verifySearchResults() {
    cy.get('.results .card.v4.tight')
    .should('have.length.greaterThan', 0)
    .each(($el) => {
      cy.wrap($el).invoke('css', 'border', '3px solid red')
    })
    cy.screenshotComData('searchResults.png', ['search']);
  }

  verifyNoResultsMessage() {
    cy.get('.results.flex')
    .should('contain', 'Não foram encontrados filmes que correspondam aos seus critérios de busca.')
    cy.screenshotComData('noResultsMessage.png', ['search']);
  }
}

export default new BuscaPage();