<template>
  <article class="resume glass reading" :class="{ review }">
    <p v-if="review" class="review-key">
      Review mode: <ins>new wording</ins> <del>removed wording</del>. Everything else is the June 2026 resume, word for word.
    </p>

    <header class="r-head">
      <h2 class="r-name">{{ RESUME.name }}</h2>
      <p class="r-title">{{ RESUME.title }}</p>
      <p class="r-contact">
        <template v-for="(c, i) in RESUME.contact" :key="c.href">
          <span v-if="i" class="sep">|</span>
          <a :href="c.href">{{ c.label }}</a>
        </template>
      </p>
      <p class="r-tagline" v-html="fmt(RESUME.tagline)"></p>
    </header>

    <section v-for="s in RESUME.sections" :key="s.label" class="r-sec">
      <h3 class="r-label" v-html="fmt(s.label)"></h3>

      <ul v-if="s.kind === 'bullets'" class="r-bullets">
        <li v-for="b in s.bullets" :key="b" v-html="fmt(b)"></li>
      </ul>

      <template v-else-if="s.kind === 'entries'">
        <div v-for="e in s.entries" :key="e.title" class="r-entry">
          <div class="r-row">
            <span class="r-org" v-html="fmt(e.title)"></span>
            <span class="r-side">{{ e.where }}</span>
          </div>
          <div class="r-row">
            <span class="r-role" v-html="fmt(e.role ?? '')"></span>
            <span class="r-side">{{ e.when }}</span>
          </div>
          <ul class="r-bullets">
            <li v-for="b in e.bullets" :key="b" v-html="fmt(b)"></li>
          </ul>
        </div>
      </template>

      <template v-else-if="s.kind === 'projects'">
        <p v-for="p in s.projects" :key="p.title" class="r-project">
          <span class="r-org" v-html="fmt(p.title)"></span>
          <span v-html="fmt(p.text)"></span>
        </p>
      </template>

      <dl v-else-if="s.kind === 'skills'" class="r-skills">
        <template v-for="row in s.rows" :key="row.k">
          <dt v-html="fmt(row.k)"></dt>
          <dd v-html="fmt(row.v)"></dd>
        </template>
      </dl>
    </section>

  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RESUME } from '~/utils/resumeData'

// /cv-and-resume?review shows every edit to the resume's wording
const route = useRoute()
const review = computed(() => route.query.review !== undefined)

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// resumeData.ts marks edits inline: {+added+}, {-removed-}, **bold**.
// Normally additions read as plain text and removals vanish; in review mode
// they become <ins> and <del>.
function fmt(text: string) {
  let html = escape(text)
  html = review.value
    ? html.replace(/\{-([\s\S]*?)-\}/g, '<del>$1</del>').replace(/\{\+([\s\S]*?)\+\}/g, '<ins>$1</ins>')
    : html.replace(/\{-[\s\S]*?-\}/g, '').replace(/\{\+([\s\S]*?)\+\}/g, '$1')
  return html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}
</script>

<style scoped>
.resume { font-size: 0.92rem; line-height: 1.5; }
.resume a { color: var(--text); text-decoration-color: var(--contour-minor); text-underline-offset: 3px; }
.resume a:hover { color: var(--link); text-decoration-color: var(--link); }
.resume :deep(strong) { font-weight: 700; color: var(--text); }

.r-head { text-align: center; }
.r-name { font-size: 2rem; font-weight: 200; }
.r-title { font-family: var(--mono); font-size: 0.7rem; letter-spacing: 0.14em; color: var(--link); margin: 0.4rem 0 0; }
.r-contact { margin: 0.5rem 0 0; font-size: 0.82rem; color: var(--text-dim); }
.r-contact .sep { color: var(--text-faint); margin: 0 0.5rem; }
.r-tagline { margin: 0.8rem auto 0; max-width: 60ch; color: var(--text-dim); text-wrap: balance; }
.r-tagline:empty { display: none; }

.r-sec { margin-top: 1.3rem; }
.r-label {
  font-family: var(--serif-display); font-weight: 400; font-size: 1.15rem; color: var(--link);
  padding-bottom: 0.25rem; border-bottom: 1px solid var(--contour-minor); margin-bottom: 0.6rem;
}
.r-entry { margin-bottom: 0.8rem; }
.r-entry:last-child { margin-bottom: 0; }
.r-row { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
.r-org { font-weight: 700; }
.r-role { font-style: italic; color: var(--text-dim); }
.r-side { font-family: var(--mono); font-size: 0.68rem; color: var(--text-faint); white-space: nowrap; flex-shrink: 0; }
.r-bullets { margin: 0.3rem 0 0; padding-left: 1.1rem; color: var(--text-dim); }
.r-bullets li { margin: 0 0 0.2rem; }
.r-project { margin: 0 0 0.55rem; color: var(--text-dim); }
.r-project .r-org { color: var(--text); margin-right: 0.5rem; }
.r-skills { display: grid; grid-template-columns: max-content 1fr; gap: 0.3rem 1rem; margin: 0; }
.r-skills dt { font-weight: 700; }
.r-skills dd { margin: 0; color: var(--text-dim); }

/* ── review mode: every wording edit, marked ───────────────────────── */
.review-key {
  margin: 0 0 1.2rem; padding: 0.6rem 0.8rem; border: 1px dashed var(--border); border-radius: 10px;
  font-family: var(--mono); font-size: 0.72rem; color: var(--text-dim);
}
.resume :deep(ins), .review-key ins {
  text-decoration: none; color: #0b1f14; background: #7ee2a8; border-radius: 3px; padding: 0 0.15em;
  -webkit-box-decoration-break: clone; box-decoration-break: clone;
}
.resume :deep(ins strong) { color: inherit; }
.resume :deep(del), .review-key del {
  color: #ff9a9a; background: rgba(255, 90, 90, 0.16); border-radius: 3px; padding: 0 0.15em;
  text-decoration: line-through;
}

@media (max-width: 600px) {
  .resume { font-size: 0.86rem; }
  .r-name { font-size: 1.6rem; }
  .r-contact { font-size: 0.78rem; line-height: 1.7; }
  .r-label { font-size: 1.05rem; }
  .r-row { flex-wrap: wrap; gap: 0 0.6rem; }
  .r-side { white-space: normal; }
  .r-skills { grid-template-columns: 1fr; gap: 0; }
  .r-skills dd { margin-bottom: 0.45rem; }
}
</style>
