<template>
  <canvas ref="canvasEl" class="ball-drop" aria-hidden="true"></canvas>
</template>

<script setup lang="ts">
// Easter egg: triple-click (or triple-tap) anywhere and a ball bounces across the
// page. The three.js scene (~/Experience/BallDrop.js) is only downloaded and
// started on the first triple-click, so it costs nothing until then.
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvasEl = ref<HTMLCanvasElement | null>(null)
let scene: any = null
let loading: Promise<any> | null = null

// three clicks, each within GAP ms and NEAR px of the one before. Counted by hand
// (not MouseEvent.detail) so mouse and touch behave the same.
const GAP = 400, NEAR = 40
let count = 0, lastT = 0, lastX = 0, lastY = 0

async function onClick(e: MouseEvent) {
  // leave controls alone: links, buttons, the bio slider, the lil-gui panel
  if ((e.target as Element | null)?.closest?.('a, button, input, textarea, select, label, .lil-gui')) {
    count = 0
    return
  }
  const near = Math.hypot(e.clientX - lastX, e.clientY - lastY) < NEAR
  count = e.timeStamp - lastT < GAP && near ? count + 1 : 1
  lastT = e.timeStamp; lastX = e.clientX; lastY = e.clientY
  if (count < 3) return
  count = 0

  window.getSelection()?.removeAllRanges()   // a triple-click selects the paragraph; undo that
  const x = e.clientX, y = e.clientY
  if (!scene) {
    loading ??= import('~/Experience/BallDrop.js')
    const { default: BallDrop } = await loading
    if (!canvasEl.value) return               // unmounted while loading
    scene ??= new BallDrop(canvasEl.value)
  }
  scene.drop(x, y)
}

onMounted(() => document.addEventListener('click', onClick))
onBeforeUnmount(() => {
  document.removeEventListener('click', onClick)
  scene?.destroy()
  scene = null
})
</script>

<style scoped>
/* over the page, but never in the way of it */
.ball-drop {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 900;            /* above .page (2), below the lil-gui panel (1000) */
  pointer-events: none;
}
</style>
