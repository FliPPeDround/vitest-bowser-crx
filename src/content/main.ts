console.log('[CRXJS] Hello world from content script!')

function changeAppContent() {
  const appElement = document.getElementById('app')
  if (appElement) {
    appElement.innerHTML = 'crxjs'
  }
}


changeAppContent()
