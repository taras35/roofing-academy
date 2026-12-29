import IMask from "imask";

const rootSelector = '[data-js-input-mask]'

class InputMask {
  constructor(rootElement) {
    this.rootElement = rootElement

    this.init()
  }

  init() {
    const mask = this.rootElement.dataset.jsInputMask

    IMask(this.rootElement, { mask })
  }
}

class InputMaskCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll(rootSelector).forEach(element => {
      new InputMask(element)
    })
  }
}

export default InputMaskCollection