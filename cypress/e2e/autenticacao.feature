Feature: Autenticação

 Background:
    Given que acesso a página de login

  Scenario: Login válido autentica o usuário
    When faço login com as credenciais "<usuario>" "<senha>"
    Then devo visualizar o estado autenticado ex: avatar menu da conta

    Examples:
      | usuario       | senha     |
      | vbteste       | 1234      |


   Scenario: Login inválido apresenta mensagem de erro
    When faço login com as credenciais "<usuario>" "<senha>"
    Then devo visualizar uma mensagem de erro de autenticação

    Examples:
      | usuario        | senha      |
      | vbtestee       | 12345      |