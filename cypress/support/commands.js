// cypress/support/commands.js

Cypress.Commands.add('createUser', (userData) => {
  cy.request({
    method: 'POST',
    url: '/users',
    body: userData,
    headers: { 'Content-Type': 'application/json' },
  }).then((response) => {
    expect(response.status).to.eq(200);
    return response;
  });
});

Cypress.Commands.add('getUser', (userId) => {
  cy.request({
    method: 'GET',
    url: `/users/${userId}`,
    failOnStatusCode: false,
  }).then((response) => response);
});

Cypress.Commands.add('updateUser', (userId, firstName, surName) => {
  cy.request({
    method: 'PUT',
    url: `/users/${userId}`,
    qs: {
      firstName: firstName,
      surName: surName,
    },
    headers: { 'accept': '*/*' },
  }).then((response) => {
    expect(response.status).to.eq(200);
    return response;
  });
});

Cypress.Commands.add('deleteUser', (userId) => {
  cy.request({
    method: 'DELETE',
    url: `/users/${userId}`,
    failOnStatusCode: false,
  }).then((response) => {
    expect(response.status).to.be.oneOf([200, 204]);
    return response;
  });
});