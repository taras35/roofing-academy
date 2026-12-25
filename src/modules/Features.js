class Features {
  selectors = {
    root: '[data-js-features]',
    button: '[data-js-features-button]',
    icon: '[data-js-features-icon]',
    hint: '[data-js-features-hint]',
  }

  stateClasses = {
    isActive: 'is-active',
  }

  constructor() {
    this.rootElement =  document.querySelector(this.selectors.root)
    this.buttonElement = this.rootElement.querySelector(this.selectors.button)
    this.iconElement = this.rootElement.querySelector(this.selectors.icon)
    this.hintElement = this.rootElement.querySelector(this.selectors.hint)
    this.mediaQuery = window.matchMedia('(min-width: 767px)')

    this.bindEvents()
    this.syncStates()
  }

  onButtonClick = () => {
    this.rootElement.classList.toggle(this.stateClasses.isActive)
    this.iconElement.classList.toggle(this.stateClasses.isActive)
    this.hintElement.classList.toggle(this.stateClasses.isActive)
  }

  onAreaClick = ({ target }) => {
    if (
      !this.rootElement.contains(target) &&
      this.rootElement.classList.contains(this.stateClasses.isActive) &&
      window.innerWidth <= 767
    ) {
      this.onButtonClick()
    }
  }

  close() {
    this.rootElement.classList.remove(this.stateClasses.isActive)
    this.iconElement.classList.remove(this.stateClasses.isActive)
    this.hintElement.classList.remove(this.stateClasses.isActive)
  }

  syncStates = () => {
    if (
      this.mediaQuery.matches &&
      this.rootElement.classList.contains(this.stateClasses.isActive)
    ) {
      this.close()
    }
  }

  bindEvents() {
    document.documentElement.addEventListener('click', this.onAreaClick)
    this.buttonElement.addEventListener('click', this.onButtonClick)
    this.mediaQuery.addEventListener('change', this.syncStates)
  }
}

export default Features