<template>
  <section class="projects">
    <p v-if="label" class="section-label">{{ label }}</p>
    <ContentList :query="query" path="/projects" v-slot="{ list }">
      <div class="cards">
        <template v-for="project in list" :key="project._path">
          <article v-if="!project.draft" class="card glass" :class="{ open: open.has(project._path) }">
            <img
              class="thumb"
              :src="'/images/projects/thumbnails-resized/' + project.thumbnail"
              :alt="project.title + ' thumbnail image'"
              loading="lazy"
            />
            <h3 class="card-title">
              {{ project.title }}
              <svg
                v-if="project.award"
                class="award"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-label="Award-winning project"
                role="img"
              >
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </svg>
              <span class="time">{{ project.displayYear }}</span>
            </h3>
            <!-- the excerpt is clamped to a few lines; v-clamped flags the ones
                 that actually hide something, and only those get the toggle -->
            <div v-clamped class="excerpt">
              <ContentDoc :path="project._path" v-slot="{ doc }">
                <ContentRenderer :value="doc" :excerpt="true" />
              </ContentDoc>
            </div>
            <button
              class="more"
              type="button"
              :aria-expanded="open.has(project._path)"
              @click="toggle(project._path)"
            >
              {{ open.has(project._path) ? 'show less' : 'read more' }}
            </button>
            <NuxtLink v-if="project.hasMore" class="full-page" :to="`${project.slug}`">
              full page →
            </NuxtLink>
          </article>
        </template>
      </div>
    </ContentList>
    <NuxtLink v-if="featured" class="all-link" to="/projects">see all projects →</NuxtLink>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import type { Directive } from 'vue'
import type { QueryBuilderParams } from '@nuxt/content/dist/runtime/types'

// featured: homepage mode — only the top-three `featured: true` projects plus
// an "all projects →" link. Otherwise the full newest-first list (/projects).
const props = defineProps<{ featured?: boolean; label?: string }>()

const label = computed(() => props.label ?? (props.featured ? 'selected projects' : 'all projects'))
const query = computed<QueryBuilderParams>(() => ({
  path: '/projects',
  sort: [{ year: -1 }],
  ...(props.featured ? { where: [{ featured: true }] } : {}),
}))

// which tiles are expanded (by content path)
const open = reactive(new Set<string>())
function toggle(path: string) {
  if (open.has(path)) open.delete(path)
  else open.add(path)
}

// v-clamped: sets data-clamped="true" on an excerpt whose collapsed state hides
// something (a clamped paragraph, or a child that is display:none), so the
// "read more" button only shows where there is more to read. It re-measures
// on resize and when the async markdown arrives, and keeps its last answer
// while the tile is open (nothing is hidden then, but "show less" must stay).
const observers = new WeakMap<HTMLElement, { ro: ResizeObserver; mo: MutationObserver }>()
function measure(el: HTMLElement) {
  if (el.closest('.card')?.classList.contains('open')) return
  const hidden = Array.from(el.querySelectorAll<HTMLElement>('p, .links')).some(
    (n) => n.offsetParent === null || n.scrollHeight > n.clientHeight + 1,
  )
  el.dataset.clamped = String(hidden)
}
const vClamped: Directive<HTMLElement> = {
  mounted(el) {
    const ro = new ResizeObserver(() => measure(el))
    const mo = new MutationObserver(() => measure(el))
    ro.observe(el)
    mo.observe(el, { childList: true, subtree: true })
    observers.set(el, { ro, mo })
    measure(el)
  },
  updated: (el) => measure(el),
  unmounted(el) {
    const o = observers.get(el)
    o?.ro.disconnect()
    o?.mo.disconnect()
  },
}
</script>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.4rem;
  align-items: start;
}

/* liquid-glass project card */
.card {
  min-width: 0;
  padding: 0.9rem;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
}
.thumb { width: 100%; height: 160px; object-fit: cover; border-radius: 11px; display: block; }
.card-title { font-weight: 300; font-size: 1.08rem; margin: 0.8rem 0 0.1rem; }
.card-title .time { color: var(--text-faint); font-size: 0.85rem; font-weight: 300; }
.card :deep(p) { font-size: 0.96rem; line-height: 1.5; color: var(--text-dim); margin: 0.3rem 0 0; }
.award {
  width: 0.95em; height: 0.95em; vertical-align: -0.08em; margin-left: 0.1em;
  color: var(--text-faint); flex-shrink: 0;
}

/* collapsed: the first paragraph, cut with an ellipsis after a few lines */
.card:not(.open) .excerpt :deep(p) {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  overflow: hidden;
}
.card:not(.open) .excerpt :deep(p ~ p) { display: none; }

.more, .full-page {
  align-self: flex-start; margin-top: 0.45rem; padding: 0;
  font-size: 0.9rem; font-weight: 300; color: var(--link);
}
.more {
  display: none; background: none; border: 0; cursor: pointer;
  text-decoration: underline; text-underline-offset: 3px;
}
.excerpt[data-clamped="true"] + .more { display: inline-block; }

/* phones: two tiles a row, a short thumbnail and three lines of text, so the
   first screen holds four projects. Opening a tile gives it the full row. */
@media (max-width: 600px) {
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.55rem; }
  .card { padding: 0.5rem; border-radius: 12px; }
  .thumb { height: 84px; border-radius: 8px; }
  .card-title { font-size: 1.05rem; line-height: 1.2; margin: 0.5rem 0 0; }
  .card-title .time { font-size: 0.8rem; }
  .card :deep(p) { font-size: 0.9rem; line-height: 1.28; margin-top: 0.25rem; }
  .card:not(.open) .excerpt :deep(p) { -webkit-line-clamp: 3; line-clamp: 3; }
  .card:not(.open) .excerpt :deep(.links) { display: none; }
  .more, .full-page { font-size: 0.9rem; margin-top: 0.3rem; }

  .card.open { grid-column: 1 / -1; padding: 0.7rem; }
  .card.open .thumb { height: 150px; }
  .card.open :deep(p) { font-size: 1rem; line-height: 1.5; }
}

/* the deliberate, can't-miss route to the archive */
.all-link {
  display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.6rem;
  font-family: var(--serif-display); font-weight: 400; font-size: 1.15rem; color: var(--link);
  text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1.5px;
  transition: gap 200ms var(--ease), text-decoration-thickness 200ms var(--ease);
}
.all-link:hover { gap: 0.9rem; text-decoration-thickness: 2.5px; }
</style>
