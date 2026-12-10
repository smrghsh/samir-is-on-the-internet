<template>
  <article class="cv glass reading">
    <header class="cv-head">
      <h2 class="cv-name">Curriculum Vitae</h2>
      <span class="cv-updated">{{ CV.updated }}</span>
    </header>
    <!-- markup comes from the CV's own builders (data/cv-data.js); the classes
         below (.sec, .e, .e-pub …) are the ones it emits -->
    <div class="cv-contact" v-html="CV.contactMarkup()"></div>
    <div class="cv-sections" v-html="CV.sectionsMarkup()"></div>
  </article>
</template>

<script setup lang="ts">
import { CV } from '~/utils/cv'
</script>

<style scoped>
.cv { font-size: 0.92rem; line-height: 1.5; }
.cv-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
.cv-name { font-size: 1.7rem; font-weight: 200; }
.cv-updated { font-family: var(--mono); font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-faint); }
.cv-contact { margin-top: 0.6rem; font-size: 0.82rem; color: var(--text-dim); display: flex; flex-wrap: wrap; align-items: center; }
.cv-contact :deep(.c-sep) { color: var(--text-faint); margin: 0 0.6rem; }
.cv :deep(a) { color: var(--text); text-decoration-color: var(--contour-minor); text-underline-offset: 3px; }
.cv :deep(a:hover) { color: var(--link); text-decoration-color: var(--link); }

/* section: label on the left, body on the right */
.cv :deep(.sec) {
  display: grid; grid-template-columns: 8.5rem 1fr; gap: 0 1.4rem;
  padding: 1.2rem 0 1.1rem; border-top: 1px solid var(--contour-minor);
}
.cv :deep(.sec:first-child) { margin-top: 1rem; }
.cv :deep(.sec-label) { font-family: var(--serif-display); font-weight: 500; font-size: 0.86rem; color: var(--link); line-height: 1.3; margin: 0.15rem 0 0; }
.cv :deep(.sec-body) { min-width: 0; }

.cv :deep(.e) { margin: 0 0 0.85rem; }
.cv :deep(.e:last-child) { margin-bottom: 0; }
.cv :deep(.e-top) { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
.cv :deep(.e-title) { font-family: var(--sans); font-weight: 600; font-size: 0.95rem; line-height: 1.35; margin: 0; }
.cv :deep(.e-title-link) { text-decoration: none; }
.cv :deep(.e-when) { font-family: var(--mono); font-size: 0.68rem; color: var(--text-faint); white-space: nowrap; flex-shrink: 0; }
.cv :deep(.e-line) { margin: 0.15rem 0 0; color: var(--text-dim); }
.cv :deep(.dot) { color: var(--text-faint); margin: 0 0.3rem; }
.cv :deep(.e-authors) { margin: 0.2rem 0 0; font-size: 0.86rem; color: var(--text-dim); }
.cv :deep(.e-authors .me) { color: var(--text); font-weight: 700; }
.cv :deep(.e-venue) { margin: 0.05rem 0 0; font-size: 0.82rem; font-style: italic; color: var(--text-faint); }
.cv :deep(.e-award) { width: 1em; height: 1em; vertical-align: -0.12em; margin-left: 0.15em; color: var(--link); }
.cv :deep(.e-compact) { margin-bottom: 0.35rem; }
.cv :deep(.e-compact .e-title), .cv :deep(.e-talk .e-title) { font-weight: 500; }
.cv :deep(.sec--talks .sec-body) { columns: 2; column-gap: 1.6rem; }
.cv :deep(.e-talk) { break-inside: avoid; margin-bottom: 0.65rem; }
.cv :deep(.kv) { margin: 0 0 0.3rem; display: flex; gap: 0.5rem; }
.cv :deep(.kv-k) { font-weight: 600; min-width: 9.5em; }
.cv :deep(.kv-v) { color: var(--text-dim); }

@media (max-width: 600px) {
  .cv { font-size: 0.86rem; }
  .cv-name { font-size: 1.4rem; }
  .cv :deep(.sec) { grid-template-columns: 1fr; gap: 0.4rem; padding: 0.9rem 0 0.8rem; }
  .cv :deep(.sec-label) { font-size: 0.95rem; }
  .cv :deep(.e-top) { flex-wrap: wrap; gap: 0 0.6rem; }
  .cv :deep(.e-when) { white-space: normal; }
  .cv :deep(.sec--talks .sec-body) { columns: 1; }
  .cv :deep(.kv-k) { min-width: 7em; }
}
</style>
