// Page Object Model example
class HomePage {
  constructor(page) {
    this.page = page;
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async openGetStarted() {
    await this.getStartedLink.click();
  }
}

module.exports = { HomePage };
