const triggerSelector = '[data-js-popup-trigger]'

class Popup {
  selectors = {
    closeButton: '[data-js-popup-close]',
  }

  stateClasses = {
    isActive: 'is-active',
  }

  constructor(rootElement) {
    this.rootElement = rootElement
    this.popupBodyElement = document.querySelector(`[${this.rootElement.dataset.jsPopupTrigger}]`)
    this.closeButtonElement = this.popupBodyElement.querySelector(this.selectors.closeButton)

    this.bindEvents()
  }

  onCloseButtonClick = () => {
    this.popupBodyElement.classList.remove(this.stateClasses.isActive)
  }

  onEsc = (event) => {
    if (
      this.popupBodyElement.classList.contains(this.stateClasses.isActive)
      && event.key === 'Escape'
    ) {
      this.onCloseButtonClick()
    }
  }

  onAreaClick = ({ target }) => {
    if (target === this.popupBodyElement) {
      this.onCloseButtonClick()
    }
  }

  onTriggerClick = (event) => {
    event.preventDefault()
    this.popupBodyElement.classList.add(this.stateClasses.isActive)
  }

  bindEvents() {
    this.closeButtonElement.addEventListener('click', this.onCloseButtonClick)
    this.popupBodyElement.addEventListener('click', this.onAreaClick)
    document.addEventListener('keydown', this.onEsc)
    this.rootElement.addEventListener('click', this.onTriggerClick)
  }
}

class PopupCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll(triggerSelector).forEach(element => {
      new Popup(element)
    })
  }
}

export default PopupCollection