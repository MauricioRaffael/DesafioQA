describe('E2E - Cadastro, Login e Logout', () => {

  const email = `teste${Date.now()}@teste.com`
  const senha = 'Senha123!'
  const nome = 'Usuario Teste'

  beforeEach(() => {
    cy.visit('https://automationpratice.com.br/')
  })


  it('Cenário 1 - Cadastro bem sucedido', () => {

    cy.get('a').contains('Cadastro').first().click()

    cy.contains('Cadastro de usuário').should('be.visible')

    cy.get('input[placeholder="Nome"]').type(nome)
    cy.get('input[placeholder="E-mail"]').type(email)
    cy.get('input[placeholder="Senha"]').type(senha)

    cy.get('button').contains('CADASTRAR').click()

    cy.get('a').contains('Login').should('be.visible')

  })


  it('Cenário 2 - Logout da conta', () => {

    cy.get('a').contains('Login').first().click()

    cy.contains('Login').should('be.visible')

    cy.get('input[type="email"]').type(email)
    cy.get('input[type="password"]').type(senha)

    cy.get('button').contains('LOGIN').click()

    cy.contains('Logout', { timeout: 10000 }).should('be.visible')

    cy.contains('Logout').click()

    cy.get('a').contains('Login').should('be.visible')

  })


  it('Cenário 3 - Cadastro com campos obrigatórios vazios', () => {

    cy.get('a').contains('Cadastro').first().click()

    cy.contains('Cadastro de usuário').should('be.visible')

    cy.get('button').contains('CADASTRAR').click()

    cy.get('input[placeholder="Nome"]').then(($input) => {
      expect($input[0].validationMessage).to.not.equal('')
    })

  })

})