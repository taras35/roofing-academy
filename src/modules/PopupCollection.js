const triggerSelector = '[data-js-popup-trigger]'

class Popup {
  selectors = {
    closeButton: '[data-js-popup-close]',
    body: 'data-js-popup-body',
  }

  stateClasses = {
    isActive: 'is-active',
    isLock: 'is-lock',
  }

  constructor(rootElement, collection) {
    this.rootElement = rootElement
    this.collection = collection
    this.elementSelector = `[${this.selectors.body}="${this.rootElement.dataset.jsPopupTrigger}"]`
    this.popupBodyElement = document.querySelector(this.elementSelector)
    this.closeButtonElement = this.popupBodyElement.querySelector(this.selectors.closeButton)

    this.bindEvents()
  }

  close() {
    const stack = this.collection.activePopupStack
    const index = stack.indexOf(this)

    if (index === -1) return

    this.popupBodyElement.classList.remove(this.stateClasses.isActive)
    stack.splice(index, 1)

    if (stack.length === 0) {
      document.documentElement.classList.remove(this.stateClasses.isLock)
    }
  }

  open() {
    const stack = this.collection.activePopupStack
    if (stack.includes(this)) return

    this.popupBodyElement.classList.add(this.stateClasses.isActive)
    document.documentElement.classList.add(this.stateClasses.isLock)
    stack.push(this)
  }

  onAreaClick = ({ target }) => {
    if (target === this.popupBodyElement) {
      this.close()
    }
  }

  onTriggerClick = (event) => {
    event.preventDefault()
    this.open()
  }

  onCloseButtonClick = () => this.close()

  bindEvents() {
    this.closeButtonElement.addEventListener('click', this.onCloseButtonClick)
    this.popupBodyElement.addEventListener('click', this.onAreaClick)
    this.rootElement.addEventListener('click', this.onTriggerClick)
  }
}

class PopupCollection {
  activePopupStack = []

  constructor() {
    this.init()
    this.bindEvents()
  }

  init() {
    document.querySelectorAll(triggerSelector).forEach(element => {
      new Popup(element, this)
    })
  }

  onEsc = ({ key }) => {
    if (key !== 'Escape') return

    const index = this.activePopupStack.length - 1

    if (index === -1) return

    this.activePopupStack[index].close()
  }

  bindEvents() {
    document.addEventListener('keydown', this.onEsc)
  }
}

export default PopupCollection