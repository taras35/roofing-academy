import getCSSVariablesFromIdAndAttr
  from "../utils/getCSSVariablesFromIdAndAttr";

const rootSelector = '[data-js-resize-observer]'

class ResizeWatcher {
  constructor(rootElement) {
    this.rootElement = rootElement
    this.init()
  }

  init() {
    const observer = new ResizeObserver((entries) => {
      entries.forEach(entry => {
        const cssName = getCSSVariablesFromIdAndAttr(this.rootElement)
        const widthPx = entry.borderBoxSize[0].inlineSize.toFixed(2)
        const heightPx = entry.borderBoxSize[0].blockSize.toFixed(2)
        const heightVh = (heightPx / window.innerHeight) * 100
        const widthVh = (heightPx / window.innerWidth) * 100
        const cssNameWidth = cssName + '-width'
        const cssNameHeight = cssName + '-height'

        document.documentElement.style.setProperty(cssNameWidth, `${widthVh}vh`)
        document.documentElement.style.setProperty(cssNameHeight, `${heightVh}vh`)
      })
    })

    observer.observe(this.rootElement)
  }
}

class ResizeWatcherCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll(rootSelector).forEach((element) => {
      new ResizeWatcher(element)
    })
  }
}

export default ResizeWatcherCollection

