// utils/cv.ts
// The CV's content and its HTML builders, from data/cv-data.js. That file is a
// verbatim copy of cv-data.js in the separate `cv` repo (which also prints the
// PDF); refresh it with scripts/sync-cv.sh and do not edit it here.
// It is a plain browser script that sets window.CV, so it is run against a
// stand-in `window` to work during prerender as well.
import source from '~/data/cv-data.js?raw'

type CvData = {
  name: string
  updated: string
  contactMarkup: (sep?: string) => string
  sectionsMarkup: (opts?: { skip?: string[] }) => string
}

const scope: { CV?: CvData } = {}
// eslint-disable-next-line no-new-func
new Function('window', source)(scope)

export const CV = scope.CV as CvData
