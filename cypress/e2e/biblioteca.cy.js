describe('Biblioteca Lecturas para Todos', () => {
  describe('catalogo de libros', () => {
    beforeEach(() => {
      cy.intercept('GET', 'https://openlibrary.org/search.json*', { body: { docs: [{ cover_i: 1 }] } })
      cy.visit('/')
      cy.get('[data-testid="tarjeta-libro"]', { timeout: 10000 }).should('have.length', 10)
    })

    it('entra directo al catalogo sin login', () => {
      cy.contains('h1', 'Catalogo de libros').should('be.visible')
      cy.contains('Lecturas para Todos').should('be.visible')
      cy.get('select#genero').should('have.value', 'Novela')
    })

    it('muestra maximo 10 libros por genero aunque existan mas', () => {
      cy.contains('Mostrando 10 libros de Novela (maximo 10 por genero)').should('be.visible')
      cy.get('[data-testid="tarjeta-libro"]').should('have.length', 10)
    })

    it('muestra titulo, autor, ISBN y copias de cada libro', () => {
      cy.get('[data-testid="tarjeta-libro"]')
        .first()
        .within(() => {
          cy.contains('Cien anos de soledad').should('be.visible')
          cy.contains('Gabriel Garcia Marquez').should('be.visible')
          cy.contains('ISBN 978-956-').should('be.visible')
          cy.contains('Prestadas: 2').should('be.visible')
          cy.contains('Disponibles:').should('be.visible')
        })
    })

    it('filtra los libros por genero literario', () => {
      cy.get('select#genero').select('Poesia')
      cy.contains('Mostrando 4 libros de Poesia (maximo 10 por genero)', { timeout: 10000 }).should('be.visible')
      cy.get('[data-testid="tarjeta-libro"]').should('have.length', 4)
      cy.contains('Altazor').should('be.visible')
      cy.contains('Cien anos de soledad').should('not.exist')

      cy.get('select#genero').select('Ciencia ficcion')
      cy.contains('Mostrando 8 libros de Ciencia ficcion', { timeout: 10000 }).should('be.visible')
      cy.get('[data-testid="tarjeta-libro"]').should('have.length', 8)
      cy.contains('Dune').should('be.visible')
    })

    it('muestra una portada para cada libro', () => {
      cy.get('[data-testid="portada-libro"]').should('have.length', 10)
      cy.get('[data-testid="tarjeta-libro"]')
        .first()
        .find('[data-testid="portada-libro"] img, [data-testid="portada-libro"] [data-testid="portada-respaldo"]')
        .should('exist')
    })

    it('muestra los usuarios que tienen copias prestadas de un libro', () => {
      cy.contains('[data-testid="tarjeta-libro"]', 'Cien anos de soledad')
        .contains('button', 'Ver prestatarios (2)')
        .click()
      cy.contains('Valentina Munoz').should('be.visible')
      cy.contains('Tomas Herrera').should('be.visible')
      cy.contains('button', 'Ocultar prestatarios').click()
      cy.contains('Valentina Munoz').should('not.exist')
    })

    it('indica cuando un libro no tiene copias disponibles', () => {
      cy.contains('[data-testid="tarjeta-libro"]', 'Rayuela').should('contain', 'Disponibles: 0')
    })

    it('avisa cuando un libro no tiene copias prestadas', () => {
      cy.contains('[data-testid="tarjeta-libro"]', 'Pedro Paramo')
        .contains('button', 'Ver prestatarios (0)')
        .click()
      cy.contains('Sin copias prestadas actualmente').should('be.visible')
    })
  })

  describe('usuarios y prestamos', () => {
    beforeEach(() => {
      cy.visit('/')
      cy.contains('a', 'Usuarios').click()
      cy.get('[data-testid="tarjeta-usuario"]', { timeout: 10000 }).should('have.length', 8)
    })

    it('lista los usuarios con los libros que han pedido en prestamo', () => {
      cy.contains('h1', 'Usuarios y libros prestados').should('be.visible')
      cy.contains('[data-testid="tarjeta-usuario"]', 'Camila Rojas').within(() => {
        cy.contains('camila.rojas@correo.cl').should('be.visible')
        cy.contains('Cien anos de soledad').should('be.visible')
        cy.contains('Gabriel Garcia Marquez').should('be.visible')
        cy.contains('th', 'ISBN').should('be.visible')
        cy.contains('Devuelto').should('be.visible')
        cy.contains('Pendiente').should('be.visible')
      })
    })

    it('muestra las fechas de prestamo y devolucion', () => {
      cy.contains('[data-testid="tarjeta-usuario"]', 'Matias Soto').within(() => {
        cy.contains('th', 'Prestamo').should('be.visible')
        cy.contains('th', 'Devolucion').should('be.visible')
        cy.contains('Rayuela').should('be.visible')
        cy.contains('2026').should('be.visible')
      })
    })

    it('vuelve al catalogo desde la navegacion', () => {
      cy.contains('a', 'Libros').click()
      cy.contains('h1', 'Catalogo de libros').should('be.visible')
    })
  })

  describe('rutas', () => {
    it('muestra la pagina no encontrada en una ruta inexistente', () => {
      cy.visit('/#/ruta-que-no-existe')
      cy.contains('h1', 'Pagina no encontrada').should('be.visible')
      cy.contains('a', 'Volver al catalogo').click()
      cy.contains('h1', 'Catalogo de libros').should('be.visible')
    })
  })
})
