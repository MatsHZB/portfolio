const longestWaitInMilliseconds = 1500

export function waitForWebFont(): Promise<unknown> {
  const fontLoaded = document.fonts.load('1em "Archivo Variable"', 'Mats').catch(() => undefined)
  const waitedLongEnough = new Promise((resolve) => {
    setTimeout(resolve, longestWaitInMilliseconds)
  })
  return Promise.race([fontLoaded, waitedLongEnough])
}
