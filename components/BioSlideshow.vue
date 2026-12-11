<template>
  <figure class="slideshow glass" aria-label="photo slideshow">
    <!-- stage: a sliding track that follows the finger, snaps on release -->
    <div
      class="stage"
      ref="stageEl"
      @touchstart.passive="onTouchStart"
      @touchmove.passive="onTouchMove"
      @touchend.passive="onTouchEnd"
      @keydown.left.prevent="prev"
      @keydown.right.prevent="next"
      tabindex="0"
      role="group"
      :aria-roledescription="'slide ' + (index + 1) + ' of ' + slides.length"
    >
      <div
        class="track"
        :class="{ dragging }"
        :style="{ transform: 'translateX(calc(' + (-index * 100) + '% + ' + dragPx + 'px))' }"
      >
        <div v-for="(s, i) in slides" :key="i" class="slide">
          <video
            v-if="s.video"
            :ref="(el) => (videoEls[i] = el as HTMLVideoElement)"
            :src="s.src"
            :poster="s.poster"
            :aria-label="s.alt"
            muted
            loop
            playsinline
            preload="metadata"
          />
          <img v-else :src="s.src" :alt="s.alt" loading="lazy" draggable="false" />
        </div>
      </div>

      <button class="arrow left" type="button" aria-label="previous photo" @click="prev">‹</button>
      <button class="arrow right" type="button" aria-label="next photo" @click="next">›</button>
    </div>

    <figcaption class="caption-row">
      <span class="caption">{{ slides[index].caption }}</span>
      <span class="dots" role="tablist" aria-label="choose photo">
        <button
          v-for="(s, i) in slides"
          :key="i"
          type="button"
          class="dot"
          :class="{ active: i === index }"
          :aria-label="'photo ' + (i + 1)"
          @click="go(i)"
        />
      </span>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'

const slides = [
  {
    src: '/images/bio/vr-demo.jpeg',
    alt: 'Samir presenting on stage at SIGGRAPH 2026 in Los Angeles, VR headset on and controller raised',
    caption: 'presenting at SIGGRAPH \u201926 in LA',
  },
  {
    src: '/images/bio/mxr-talk.jpeg',
    alt: 'Samir presenting his wildfire resilience VR research at Meaningful XR 2026 in Portland',
    caption: 'presenting at Meaningful XR \u201926 \u00b7 Portland',
  },
  {
    src: '/images/bio/handstand.jpeg',
    alt: 'Samir practicing acrobatics in silhouette against stage fog at Ars Electronica 2026',
    caption: 'practicing acrobatics at Ars Electronica \u201926',
  },
  {
    src: '/images/bio/dits-performance.mp4',
    poster: '/images/bio/dits-poster.jpg',
    video: true,
    alt: 'Samir performing salsa with his team at Dancing in the Streets 2026 in downtown Santa Cruz',
    caption: 'performing salsa in downtown Santa Cruz',
  },
]

const index = ref(0)
const next = () => (index.value = Math.min(index.value + 1, slides.length - 1))
const prev = () => (index.value = Math.max(index.value - 1, 0))
const go = (i: number) => (index.value = i)

/* videos play only while their slide is showing */
const videoEls = ref<(HTMLVideoElement | null)[]>([])
function syncVideos() {
  videoEls.value.forEach((v, i) => {
    if (!v) return
    if (i === index.value) v.play().catch(() => {})
    else { v.pause(); v.currentTime = 0 }
  })
}
watch(index, syncVideos)
onMounted(syncVideos)

/* ── swipe: the track follows the finger, then snaps ─────────────── */
const stageEl = ref<HTMLElement | null>(null)
const dragPx = ref(0)
const dragging = ref(false)
let startX = 0
let startY = 0
let horizontal: boolean | null = null

function onTouchStart(e: TouchEvent) {
  startX = e.touches[0].clientX
  startY = e.touches[0].clientY
  horizontal = null
  dragging.value = true
}

function onTouchMove(e: TouchEvent) {
  const dx = e.touches[0].clientX - startX
  const dy = e.touches[0].clientY - startY
  // decide once whether this gesture is a horizontal swipe or a vertical scroll
  if (horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
    horizontal = Math.abs(dx) > Math.abs(dy)
  }
  if (!horizontal) return
  // rubber-band at the ends: half resistance past the first/last slide
  const atEdge = (index.value === 0 && dx > 0) || (index.value === slides.length - 1 && dx < 0)
  dragPx.value = atEdge ? dx / 2.5 : dx
}

function onTouchEnd() {
  dragging.value = false
  if (horizontal) {
    const width = stageEl.value?.clientWidth ?? 320
    // snap: past a quarter of the stage (or a decisive flick) advances
    if (dragPx.value < -width / 4) next()
    else if (dragPx.value > width / 4) prev()
  }
  dragPx.value = 0
  horizontal = null
}
</script>

<style scoped>
.slideshow {
  margin: 0 0 2.2rem;
  padding: 0.9rem;
}

/* the stage clips the sliding track; contain keeps handstands and slides
   alike uncropped, letterboxed on the glass */
.stage {
  position: relative;
  width: 100%;
  height: clamp(300px, 52vh, 540px);
  border-radius: 12px;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.35);
  outline: none;
  touch-action: pan-y;
}

.track {
  display: flex;
  height: 100%;
  transition: transform 340ms var(--ease);
}

.track.dragging {
  transition: none;
}

.slide {
  flex: 0 0 100%;
  height: 100%;
}

.slide img,
.slide video {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

/* ── arrows ───────────────────────────────────────────────────────── */
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.1rem;
  height: 2.1rem;
  display: grid;
  place-items: center;
  font-size: 1.3rem;
  line-height: 1;
  padding: 0;
  color: var(--text-dim);
  background: var(--glass-strong);
  border: 1px solid var(--glass-border);
  border-radius: 50%;
  cursor: pointer;
  transition: color 200ms var(--ease), border-color 200ms var(--ease), opacity 200ms var(--ease);
}

/* hover only where hover exists: on touch screens the turquoise would
   otherwise stick after a tap (iOS sticky hover) */
@media (hover: hover) {
  .arrow:hover {
    color: var(--link);
    border-color: var(--link);
  }
}

/* tap feedback everywhere: lights up while pressed, fades back on release */
.arrow:active {
  color: var(--link);
  border-color: var(--link);
  transition: none;
}

.arrow.left { left: 0.6rem; }
.arrow.right { right: 0.6rem; }

/* ── caption + dots ───────────────────────────────────────────────── */
.caption-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 0.7rem 0.25rem 0.1rem;
  font-family: var(--mono);
  font-size: 0.78rem;
  color: var(--text-dim);
}

.caption {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dots {
  display: flex;
  gap: 0.45rem;
  flex: none;
}

.dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: transparent;
  cursor: pointer;
  transition: background 200ms var(--ease), border-color 200ms var(--ease);
}

.dot.active {
  background: var(--link);
  border-color: var(--link);
}

@media (max-width: 600px) {
  .slideshow {
    padding: 0.55rem;
    border-radius: 14px;
  }

  .stage {
    height: clamp(240px, 46vh, 420px);
  }

  /* arrows stay, slimmer, and keep out of the finger's way */
  .arrow {
    width: 1.7rem;
    height: 1.7rem;
    font-size: 1.05rem;
  }

  .arrow.left { left: 0.45rem; }
  .arrow.right { right: 0.45rem; }

  .caption-row { font-size: 0.72rem; }
}
</style>
