// Dark Mode Toggle Functionality
const themeToggle = {
  init() {
    this.htmlElement = document.documentElement;
    this.toggleButton = document.getElementById('theme-toggle');
    this.prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    this.setupTheme();
    this.attachEventListeners();
  },

  setupTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = this.prefersDark.matches;
    
    let theme = savedTheme || (prefersDark ? 'dark' : 'light');
    this.setTheme(theme);
  },

  setTheme(theme) {
    if (theme === 'dark') {
      this.htmlElement.classList.add('dark');
      this.htmlElement.classList.remove('light');
    } else {
      this.htmlElement.classList.add('light');
      this.htmlElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
    this.updateToggleButton(theme);
  },

  updateToggleButton(theme) {
    if (this.toggleButton) {
      const icon = this.toggleButton.querySelector('.material-symbols-outlined');
      if (icon) {
        icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
      }
    }
  },

  attachEventListeners() {
    if (this.toggleButton) {
      this.toggleButton.addEventListener('click', () => this.toggle());
    }
    
    // Listen for system theme changes
    this.prefersDark.addEventListener('change', (e) => {
      const theme = e.matches ? 'dark' : 'light';
      this.setTheme(theme);
    });
  },

  toggle() {
    const currentTheme = this.htmlElement.classList.contains('dark') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  }
};

// Initialize theme toggle when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  themeToggle.init();
});
