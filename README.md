# Watch
#
##### Authors: Victor Berton
#
#

### Trilha Escolhida
Eu optei por automatizar (Trilha-a) login, busca e visualização dos detalhes do filme porque são fluxos principais da jornada do usuário. Contém dados de acesso.

### Evidências
Podem ser encontradas na pasta Cypress > Screenshots

### Estrutura do projeto
O projeto possui cenários em BBD, por isso utilizei o cypress-cucumber-preprocessor.
Os arquivos .feature com os cenários podem ser encontrados dentro da pasta e2e e os demais arquivos com códigos
podem ser encontrados nas pastas: e2e > Autenticação | Busca | Detalhes

## Overview
### 🧪 Testes Automatizados - Cypress + Cucumber
Este projeto contém a automação de testes E2E utilizando o [Cypress](https://www.cypress.io/) com suporte a [Cucumber (BDD)](https://github.com/badeball/cypress-cucumber-preprocessor).

---
## 📋 Pré-requisitos
* Node.js (v18+ recomendado)
* npm install --save-dev \
* cypress \
* @badeball/cypress-cucumber-preprocessor \
* @bahmutov/cypress-esbuild-preprocessor \
* esbuild

## 📦 O que cada uma faz:
* cypress ->	Framework de testes end-to-end
* @badeball/cypress-cucumber-preprocessor -> Suporte à escrita de testes em Gherkin (.feature)
* @bahmutov/cypress-esbuild-preprocessor -> Necessário para compilar os arquivos .feature com esbuild
* esbuild	-> Bundler rápido usado para transpilar os arquivos de teste

## Instale as dependências:

#### NPM 
npm install - npm install --save-dev cypress

#### Cucumber Preprocessor (para Gherkin)
npm install --save-dev @bahmutov/cypress-esbuild-preprocessor

#### Pré-processador esbuild
npm install --save-dev @bahmutov/cypress-esbuild-preprocessor

#### Esbuild
npm install --save-dev esbuild
#

### Ambientes utilizados
* baseUrl - a configuração pode ser encontrada no arquivo cypress.config.js. 
* Os comandos de login, destacar e print da tela podem ser encontrados no arquivo presente na pasta Support > commands.js