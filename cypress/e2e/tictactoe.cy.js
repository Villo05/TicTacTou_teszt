describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  })


  it('vane9dbDiv', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get(".elem").should('have.length',9)
    
  })
  
  it('elsoKattintasutanX', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get(".elem").eq(0).click() 
  })

  it('elsoXMasodikO', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get(".elem").eq(0).as("elem").click()
    cy.get("@elem").should('contain','X')
    cy.get(".elem").eq(1).as("elem2").click()
    cy.get("@elem2").should('contain','O')
  })

  it('eugyanArra2Katt', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get(".elem").eq(0).as("elem").click()
    cy.get("@elem").should('contain','X')
    cy.get(".elem").eq(0).as("elem").click()
    cy.get("@elem").should('contain','X')
  })


});