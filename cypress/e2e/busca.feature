Feature: Busca de filmes

 Background:
    Given que acesso a página inicial

  Scenario: Buscar título existente retorna resultados
    When pesquiso por "Inception" no campo de busca
    Then deve aparecer ao menos 1 resultado de filme
@focus 
   Scenario: Buscar termo inexistente informa ausência de resultados
    When pesquiso por "xyz123inexistente" no campo de busca
    Then deve ser exibida uma indicação de nenhum resultado encontrado