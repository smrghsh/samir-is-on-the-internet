// The triple-click easter egg: a ball drops onto the page and bounces away.
//
// The page is a tabletop seen from straight above. A ball falls toward it at the
// point you tapped (so it starts big, near the camera), bounces a few times while
// drifting sideways, and is thrown away once it has left the screen.
//
// Lifted from Anything Can Happen (web/back/balls.js + ball-styles.js): the ball
// look is drawn on a canvas and wrapped round a sphere, and the bounce is done by
// hand, with no physics library. Here gravity runs along the view axis (z)
// instead of down the wall, and the only surface is the page plane at z = 0.
//
// new BallDrop(canvas) → { drop(clientX, clientY), destroy() }
// The render loop only runs while a ball is in play.
import * as THREE from 'three'

const HWORLD = 10          // world units spanning the viewport height, at the page plane
const G = 26               // gravity toward the page
const REST = 0.66          // how much speed a bounce keeps
const RADIUS = 0.5         // ball radius on a wide screen (a twentieth of the viewport height)
const RADIUS_PER_W = 0.055 // ...but never more than this share of the width, so a phone gets a smaller ball
const STAY = [2.6, 3.4]    // seconds a ball takes to drift off screen: room for about three bounces
const DROP_HEIGHT = 6      // how far above the page a ball starts
const MAX_BALLS = 24       // mashing is fine: past this the oldest goes
const MAX_AGE = 14         // seconds; a safety net, they normally leave well before

// red top, white bottom, black band + button (Anything Can Happen's 'capture' style)
function ballTexture() {
  const W = 256, H = 128
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const g = c.getContext('2d')
  g.fillStyle = '#e8352b'; g.fillRect(0, 0, W, H / 2)
  g.fillStyle = '#f4f4f4'; g.fillRect(0, H / 2, W, H / 2)
  g.fillStyle = '#1b1b1b'; g.fillRect(0, H / 2 - 5, W, 10)
  g.beginPath(); g.arc(W / 2, H / 2, 16, 0, 7); g.fill()
  g.fillStyle = '#f4f4f4'; g.beginPath(); g.arc(W / 2, H / 2, 10, 0, 7); g.fill()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// soft round blob for the contact shadow
function shadowTexture() {
  const S = 128
  const c = document.createElement('canvas')
  c.width = S; c.height = S
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  grad.addColorStop(0, 'rgba(0,0,0,0.9)')
  grad.addColorStop(0.55, 'rgba(0,0,0,0.35)')
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grad; g.fillRect(0, 0, S, S)
  return new THREE.CanvasTexture(c)
}

export default class BallDrop {
  constructor(canvas) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.setClearColor(0x000000, 0)

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.3))
    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(-4, 6, 10)
    this.scene.add(key)

    this.geo = new THREE.SphereGeometry(1, 32, 20)
    this.mat = new THREE.MeshStandardMaterial({ map: ballTexture(), roughness: 0.35, metalness: 0.05 })
    this.shadowGeo = new THREE.PlaneGeometry(2, 2)
    this.shadowMat = new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false })

    this.balls = []
    this.raf = 0
    this.last = 0
    this.W = HWORLD
    this.H = HWORLD

    this.resize = this.resize.bind(this)
    this.frame = this.frame.bind(this)
    window.addEventListener('resize', this.resize)
    this.resize()
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight
    this.renderer.setSize(w, h, false)          // CSS sizes the canvas (fixed, full viewport)
    this.W = HWORLD * (w / h)
    this.H = HWORLD
    this.camera.aspect = w / h
    this.camera.position.set(0, 0, (HWORLD / 2) / Math.tan((this.camera.fov * Math.PI) / 360))
    this.camera.updateProjectionMatrix()
  }

  // drop a ball over the viewport point (clientX, clientY)
  drop(clientX, clientY) {
    while (this.balls.length >= MAX_BALLS) this.remove(0)

    const x = (clientX / window.innerWidth - 0.5) * this.W
    const y = (0.5 - clientY / window.innerHeight) * this.H
    const mesh = new THREE.Mesh(this.geo, this.mat)
    const r = Math.min(RADIUS, this.W * RADIUS_PER_W)
    mesh.scale.setScalar(r)
    mesh.position.set(x, y, DROP_HEIGHT)
    mesh.rotation.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28)
    const shadow = new THREE.Mesh(this.shadowGeo, this.shadowMat.clone())
    this.scene.add(shadow, mesh)

    // sideways drift: roughly toward the middle of the screen (anywhere, if it
    // landed in the middle), at the speed that reaches the edge in STAY seconds,
    // so on any screen shape it bounces a few times before it leaves
    const mid = Math.hypot(x, y) > 0.15 * Math.min(this.W, this.H)
    const a = mid ? Math.atan2(-y, -x) + (Math.random() - 0.5) * 2 : Math.random() * Math.PI * 2
    const cx = Math.cos(a), cy = Math.sin(a)
    const tx = cx ? ((cx > 0 ? this.W / 2 : -this.W / 2) - x) / cx : Infinity
    const ty = cy ? ((cy > 0 ? this.H / 2 : -this.H / 2) - y) / cy : Infinity
    const speed = Math.min(tx, ty) / (STAY[0] + Math.random() * (STAY[1] - STAY[0]))
    this.balls.push({
      mesh, shadow, r, age: 0,
      v: new THREE.Vector3(cx * speed, cy * speed, 0),
      w: new THREE.Vector3((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4),
    })

    if (!this.raf) {
      this.last = performance.now()
      this.raf = requestAnimationFrame(this.frame)
    }
  }

  remove(i) {
    const [b] = this.balls.splice(i, 1)
    if (!b) return
    this.scene.remove(b.mesh, b.shadow)
    b.shadow.material.dispose()
  }

  step(dt) {
    for (let i = this.balls.length - 1; i >= 0; i--) {
      const b = this.balls[i], p = b.mesh.position, r = b.r
      b.age += dt
      b.v.z -= G * dt
      p.addScaledVector(b.v, dt)
      b.mesh.rotation.x += b.w.x * dt
      b.mesh.rotation.y += b.w.y * dt
      b.mesh.rotation.z += b.w.z * dt

      // the page is the table: bounce, lose a little speed, pick up new spin
      if (p.z < r) {
        p.z = r
        if (b.v.z < 0) {
          b.v.z = -b.v.z * REST
          if (b.v.z < 1.2) b.v.z = 0                       // settled: it just rolls off
          b.w.set(-b.v.y * 2 + (Math.random() - 0.5) * 3, b.v.x * 2 + (Math.random() - 0.5) * 3, 0)
        }
      }

      // contact shadow: tight and dark near the page, wide and faint up high
      const h = p.z - r
      b.shadow.position.set(p.x + h * 0.12, p.y - h * 0.12, 0.01)
      b.shadow.scale.setScalar(r * (1.15 + h * 0.3))
      b.shadow.material.opacity = 0.55 / (1 + h * 0.9)

      // off the table (with room for how big it looks up close), or too old
      const pad = r * 3
      if (Math.abs(p.x) > this.W / 2 + pad || Math.abs(p.y) > this.H / 2 + pad || b.age > MAX_AGE) this.remove(i)
    }
  }

  frame(now) {
    const dt = Math.min(0.05, (now - this.last) / 1000)
    this.last = now
    this.step(dt)
    this.renderer.render(this.scene, this.camera)       // also clears the last ball's final frame
    this.raf = this.balls.length ? requestAnimationFrame(this.frame) : 0
  }

  destroy() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
    window.removeEventListener('resize', this.resize)
    while (this.balls.length) this.remove(0)
    this.geo.dispose()
    this.shadowGeo.dispose()
    this.mat.map.dispose(); this.mat.dispose()
    this.shadowMat.map.dispose(); this.shadowMat.dispose()
    this.renderer.dispose()
  }
}
