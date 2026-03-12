Feature: Detalhes de filme

 Background:
    Given que acesso a página inicial
    When pesquiso por "Inception" no campo de busca

  Scenario: Abrir a página de detalhes a partir do primeiro resultado
    When acesso o primeiro resultado de filme
    Then devo visualizar a página de detalhes contendo título, sinopse e poster
