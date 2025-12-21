describe('Sipariş Formu Testleri', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/order'); 
  });

  it('1. İsim inputuna metin girilebilmeli', () => {
    cy.get('[name="isim"]')
      .type('Kaan')
      .should('have.value', 'Kaan');
  });

  it('2. Birden fazla malzeme seçilebilmeli (en az 4, en çok 10)', () => {
    cy.get('[type="checkbox"]').check(['Pepperoni', 'Domates', 'Biber', 'Sosis', 'Mısır'], { force: true });
    cy.get('[type="checkbox"]:checked').should('have.length', 5);
  });

  it('3. Form validasyonu çalışmalı, eksik bilgi varsa buton disabled olmalı', () => {
    cy.get('[name="isim"]').type('Kaan');
    cy.get('.submit-btn').should('be.disabled');
  });

  it('4. Form doldurulup başarıyla gönderilebilmeli', () => {
    cy.get('[name="isim"]').type('Kaan');
    cy.get('[name="boyut"][value="M"]').check({ force: true });
    cy.get('[name="hamur"]').select('ince');
    cy.get('[type="checkbox"]').check(['Pepperoni', 'Domates', 'Biber', 'Sosis'], { force: true });
    cy.get('.submit-btn').should('not.be.disabled');
    cy.get('.submit-btn').click();

    cy.url().should('include', '/success');
    cy.contains('SİPARİŞ ALINDI').should('be.visible');
  });
});