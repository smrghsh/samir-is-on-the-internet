// utils/cv.ts
// The CV's content and its HTML builders, from data/cv-data.js. That file is a
// verbatim copy of cv-data.js in the separate `cv` repo (which also prints the
// PDF); refresh it with scripts/sync-cv.sh and do not edit it here.
// It is a plain browser script that sets window.CV; the cv-data-module plugin in
// nuxt.config.ts turns it into a module whose default export is that object.
// @ts-expect-error untyped, generated default export
import data from '~/data/cv-data.js'

type CvData = {
  name: string
  updated: string
  contactMarkup: (sep?: string) => string
  sectionsMarkup: (opts?: { skip?: string[] }) => string
}

export const CV = data as CvData
