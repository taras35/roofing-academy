const getCSSVariablesFromIdAndAttr = (element) => {
  const attr = element
    .getAttributeNames()
    .filter(name => name.includes('data-js-resize'))
    .join('')
  const id = element.getAttribute('id')

  return `--${attr}-${id}`
}

export default getCSSVariablesFromIdAndAttr