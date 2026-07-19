
describe('API тесты для управления пользователями', () => {
  let testUser;
  let updatedUser;

  before(() => {
    cy.fixture('users').then((data) => {
      testUser = data.newUser;
      updatedUser = data.updatedUser;
    });
  });

  it('должен создать пользователя', () => {
    cy.createUser(testUser).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      const userId = response.body.id;

      cy.getUser(userId).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body.firstName).to.eq(testUser.firstName);
        expect(getResponse.body.surName).to.eq(testUser.surName);
      });
    });
  });

  it('должен обновить пользователя', () => {
    cy.createUser(testUser).then((createResponse) => {
      expect(createResponse.status).to.eq(200);
      const userId = createResponse.body.id;

      cy.updateUser(userId, updatedUser.firstName, updatedUser.surName)
        .then((updateResponse) => {
          expect(updateResponse.status).to.eq(200);
          
          cy.getUser(userId).then((getResponse) => {
            expect(getResponse.status).to.eq(200);
            expect(getResponse.body.firstName).to.eq(updatedUser.firstName);
            expect(getResponse.body.surName).to.eq(updatedUser.surName);
          });
        });
    });
  });

  it('должен удалить пользователя', () => {
    cy.createUser(testUser).then((createResponse) => {
      expect(createResponse.status).to.eq(200);
      const userId = createResponse.body.id;

      cy.deleteUser(userId).then((deleteResponse) => {
        expect(deleteResponse.status).to.be.oneOf([200, 204]);

        cy.getUser(userId).then((getResponse) => {
          expect(getResponse.status).to.be.oneOf([400, 404]);
        });
      });
    });
  });
});