describe('Backend API Integration Verification Suite', () => {
  it('should validate the GET /posts endpoint structure', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts/1').then((response) => {
      // Verify network status code
      expect(response.status).to.eq(200);

      // Validate data structure payload
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('userId');
      expect(response.body.title).to.be.a('string');
    });
  });
});