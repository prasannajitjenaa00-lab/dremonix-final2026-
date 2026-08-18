import { useEffect, useRef, useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { projects, branchDefs } from '../data/index.js'

export default function HeroSection({ onProjectClick }) {
  const [isMobile, setIsMobile] = useState(false)
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const canvasRef = useRef(null)
  const stateRef = useRef({
    t: 0,
    growProgress: 0,
    mouse: { x: 0, y: 0 },
    hoveredCard: -1,
    cardData: projects.map(p => ({ sx: 0, sy: 0, visible: false, color: p.color, name: p.name })),
    stars: Array.from({ length: 200 }, () => ({
      x: Math.random(), y: Math.random(),
      size: Math.random() * 1.4 + 0.2,
      speed: Math.random() * 0.12 + 0.04,
      opacity: Math.random() * 0.6 + 0.1,
      twinkle: Math.random() * Math.PI * 2,
    })),
    energyOrbs: Array.from({ length: 8 }, (_, i) => ({ phase: i / 8, speed: 0.6 + Math.random() * 0.4 })),
    sparks: [],
    raf: null,
  })
  const tooltipRef = useRef(null)

  // ── Helpers ──────────────────────────────
  const S = (v, W, H) => {
    const base = Math.min(W, H) < 768 ? 830 : 900
    return v * Math.min(W, H) / base
  }
  const CX = (v, W, H, mx) => {
    const centerX = W > 1024 ? W * 0.65 : W / 2
    return centerX + S(v, W, H) + mx * S(12, W, H)
  }
  const CY = (v, W, H, my) => {
    const centerY = W < 768 ? H * 0.55 : H / 2
    return centerY - S(v, W, H) + my * S(8, W, H)
  }
  const easeInOut = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2

  const getCubicPoint = (t, p0, p1, p2, p3) => {
    const mt = 1 - t
    const mt2 = mt * mt
    const mt3 = mt2 * mt
    const t2 = t * t
    const t3 = t2 * t
    return {
      x: mt3 * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t3 * p3.x,
      y: mt3 * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t3 * p3.y,
    }
  }

  const getQuadPointAndTangent = (u, p0, pc, p1) => {
    const mu = 1 - u
    const mu2 = mu * mu
    const u2 = u * u
    const x = mu2 * p0.x + 2 * mu * u * pc.x + u2 * p1.x
    const y = mu2 * p0.y + 2 * mu * u * pc.y + u2 * p1.y
    const dx = 2 * mu * (pc.x - p0.x) + 2 * u * (p1.x - pc.x)
    const dy = 2 * mu * (pc.y - p0.y) + 2 * u * (p1.y - pc.y)
    return { x, y, angle: Math.atan2(dy, dx) }
  }

  const radGrad = (C, x, y, r, col, alpha) => {
    const g = C.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, col.replace('rgb', 'rgba').replace(')', `,${alpha})`))
    g.addColorStop(1, 'rgba(0,0,0,0)')
    C.fillStyle = g
    C.beginPath(); C.arc(x, y, r, 0, Math.PI * 2); C.fill()
  }

  // ── Draw functions ────────────────────────
  const drawBg = (C, W, H) => {
    C.clearRect(0, 0, W, H)
    const bg = C.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, H)
    bg.addColorStop(0, '#020c20'); bg.addColorStop(0.45, '#010910'); bg.addColorStop(1, '#000408')
    C.fillStyle = bg; C.fillRect(0, 0, W, H)
  }

  const drawStars = (C, W, H, stars, t) => {
    stars.forEach(p => {
      p.y -= p.speed / H; if (p.y < 0) p.y = 1
      p.twinkle += 0.01
      C.globalAlpha = p.opacity * (0.5 + 0.5 * Math.sin(p.twinkle))
      C.fillStyle = Math.random() > 0.95 ? '#ffd54f' : '#00cbd6'
      C.beginPath(); C.arc(p.x * W, p.y * H, p.size * S(1, W, H), 0, Math.PI * 2); C.fill()
    })
    C.globalAlpha = 1
  }

  const drawSeed = (C, W, H, mx, my, gp, t) => {
    if (gp > 0.15) return
    const sp = gp / 0.15, pulse = 1 + Math.sin(t * 6) * 0.15
    const x = CX(0, W, H, mx), y = CY(-100, W, H, my)
    radGrad(C, x, y, S(80, W, H) * sp * pulse, 'rgb(79,195,247)', 0.3 * sp)
    C.save(); C.globalAlpha = sp; C.shadowBlur = 30; C.shadowColor = '#00cbd6'
    C.fillStyle = '#00cbd6'; C.beginPath(); C.arc(x, y, S(9, W, H) * sp * pulse, 0, Math.PI * 2); C.fill()
    C.restore()
  }

  const drawGroundGlow = (C, W, H, mx, my, gp) => {
    if (gp < 0.1) return
    const a = Math.min((gp - 0.1) / 0.2, 1)
    C.save(); C.globalAlpha = a * 0.35
    const g = C.createRadialGradient(CX(0, W, H, mx), CY(-100, W, H, my), 0, CX(0, W, H, mx), CY(-100, W, H, my), S(200, W, H))
    g.addColorStop(0, '#0288d1'); g.addColorStop(1, 'rgba(0,0,0,0)')
    C.fillStyle = g; C.fillRect(0, 0, W, H); C.restore()
  }

  const drawRoots = (C, W, H, mx, my, gp) => {
    if (gp < 0.05) return
    const rp = Math.min((gp - 0.05) / 0.18, 1)
    const roots = [
      { dx: 90, dy: 90, cx2: 45, cy2: 30 }, { dx: -100, dy: 80, cx2: -50, cy2: 25 },
      { dx: 120, dy: 55, cx2: 60, cy2: 20 }, { dx: -80, dy: 100, cx2: -40, cy2: 35 },
      { dx: 55, dy: 110, cx2: 28, cy2: 40 }, { dx: -130, dy: 60, cx2: -65, cy2: 15 },
    ]
    roots.forEach((r, i) => {
      const p = Math.min(rp * (1 + i * 0.08), 1)
      const bx = CX(0, W, H, mx), by = CY(-100, W, H, my)
      const ex = bx + S(r.dx, W, H) * p, ey = by + S(r.dy, W, H) * p
      const cpx = bx + S(r.cx2, W, H), cpy = by + S(r.cy2, W, H)
      const grad = C.createLinearGradient(bx, by, ex, ey)
      grad.addColorStop(0, 'rgba(0,203,214,0.7)'); grad.addColorStop(0.5, 'rgba(2,136,209,0.4)'); grad.addColorStop(1, 'rgba(0,203,214,0)')
      C.save(); C.strokeStyle = grad; C.lineWidth = S(1.8 - i * 0.15, W, H); C.lineCap = 'round'
      C.shadowBlur = 8; C.shadowColor = '#00cbd6'
      C.beginPath(); C.moveTo(bx, by); C.quadraticCurveTo(cpx, cpy, ex, ey); C.stroke()
      C.restore()
    })
  }

  const drawTrunk = (C, W, H, mx, my, gp) => {
    if (gp < 0.2) return
    const tp = easeInOut(Math.min((gp - 0.2) / 0.3, 1))
    const trunkH = S(340, W, H) * tp
    const x = CX(0, W, H, mx), baseY = CY(-100, W, H, my), topY = baseY - trunkH

    const p0 = { x, y: baseY }
    const p1 = { x: x + S(8, W, H), y: baseY - trunkH * 0.3 }
    const p2 = { x: x - S(5, W, H), y: baseY - trunkH * 0.7 }
    const p3 = { x: x, y: topY }

    const segments = 25
    let points = []
    for (let i = 0; i <= segments; i++) {
      points.push(getCubicPoint(i / segments, p0, p1, p2, p3))
    }

    // 1. Draw base glowing tapered trunk
    C.save()
    C.shadowBlur = 20
    C.shadowColor = '#00cbd6'
    C.lineCap = 'round'
    const grad = C.createLinearGradient(x, baseY, x, topY)
    grad.addColorStop(0, '#0d47a1'); grad.addColorStop(0.5, '#1565c0'); grad.addColorStop(1, '#42a5f5')
    C.strokeStyle = grad

    for (let i = 1; i <= segments; i++) {
      const t = i / segments
      C.lineWidth = S(13 - t * 9, W, H)
      C.beginPath()
      C.moveTo(points[i - 1].x, points[i - 1].y)
      C.lineTo(points[i].x, points[i].y)
      C.stroke()
    }
    C.restore()

    // 2. Draw inner fibers
    C.save()
    C.shadowBlur = 6
    C.shadowColor = '#81d4fa'
    C.lineCap = 'round'
    for (let offset = -1; offset <= 1; offset++) {
      const g2 = C.createLinearGradient(x, baseY, x, topY)
      g2.addColorStop(0, 'rgba(0,203,214,0)'); g2.addColorStop(0.4, `rgba(0,203,214,${0.4 - offset * 0.1})`); g2.addColorStop(1, 'rgba(0,203,214,0)')
      C.strokeStyle = g2
      for (let i = 1; i <= segments; i++) {
        const t = i / segments
        C.lineWidth = S(1.5 * (1 - t * 0.5), W, H)
        C.beginPath()
        C.moveTo(points[i - 1].x + S(offset * 2 * (1 - t * 0.5), W, H), points[i - 1].y)
        C.lineTo(points[i].x + S(offset * 2 * (1 - t * 0.5), W, H), points[i].y)
        C.stroke()
      }
    }
    C.restore()

    // 3. Draw neon bright core line (tapered)
    C.save()
    C.strokeStyle = '#ffffff'
    C.shadowBlur = 10
    C.shadowColor = '#81d4fa'
    C.lineCap = 'round'
    for (let i = 1; i <= segments; i++) {
      const t = i / segments
      C.lineWidth = S(2.5 * (1 - t * 0.6), W, H)
      C.beginPath()
      C.moveTo(points[i - 1].x, points[i - 1].y)
      C.lineTo(points[i].x, points[i].y)
      C.stroke()
    }
    C.restore()
  }

  const drawEnergy = (C, W, H, mx, my, gp, t, orbs) => {
    if (gp < 0.3) return
    const vis = Math.min((gp - 0.3) / 0.15, 1)
    orbs.forEach((orb, i) => {
      const yp = ((t * orb.speed + orb.phase) % 1)
      const trunkH = S(340, W, H)
      const wob = Math.sin(t * 3 + i) * S(4, W, H)
      const px = CX(0, W, H, mx) + wob, py = CY(-100, W, H, my) - yp * trunkH
      C.save(); C.globalAlpha = vis * Math.sin(yp * Math.PI) * 0.9
      C.shadowBlur = 12; C.shadowColor = '#00cbd6'
      C.fillStyle = yp > 0.7 ? '#ffd54f' : '#81d4fa'
      C.beginPath(); C.arc(px, py, S(2.2, W, H), 0, Math.PI * 2); C.fill(); C.restore()
    })
  }

  const drawFlower = (C, W, H, x, y, color, prog, hovered, t) => {
    const sc = prog * (hovered ? 1.3 : 1), pulse = 1 + Math.sin(t * 3.5) * 0.1
    C.save(); C.globalAlpha = prog * 0.95

    // Soft radial glow behind the flower
    const halo = C.createRadialGradient(x, y, 0, x, y, S(35, W, H) * sc * pulse)
    halo.addColorStop(0, color.replace('rgb', 'rgba').replace(')', ',0.25)'))
    halo.addColorStop(1, 'rgba(0,0,0,0)')
    C.fillStyle = halo; C.beginPath(); C.arc(x, y, S(35, W, H) * sc * pulse, 0, Math.PI * 2); C.fill()

    // Draw lines from center to petals (filaments)
    C.strokeStyle = 'rgba(255,213,79,0.7)'
    C.lineWidth = S(1, W, H) * sc
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + t * 0.4
      const px = x + Math.cos(a) * S(14, W, H) * sc * pulse
      const py = y + Math.sin(a) * S(14, W, H) * sc * pulse
      C.beginPath(); C.moveTo(x, y); C.lineTo(px, py); C.stroke()
    }

    // Draw petals with inner radial gradient
    C.shadowBlur = hovered ? 30 : 12; C.shadowColor = color
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + t * 0.4
      const px = x + Math.cos(a) * S(14, W, H) * sc * pulse
      const py = y + Math.sin(a) * S(14, W, H) * sc * pulse

      const petalGrad = C.createRadialGradient(px, py, 0, px, py, S(6, W, H) * sc)
      petalGrad.addColorStop(0, '#ffffff')
      petalGrad.addColorStop(0.3, color)
      petalGrad.addColorStop(1, color.replace('rgb', 'rgba').replace(')', ',0.8)'))

      C.fillStyle = petalGrad; C.beginPath()
      C.arc(px, py, S(6.5, W, H) * sc, 0, Math.PI * 2); C.fill()
    }

    // Gold center sphere with radial 3D effect
    const goldGrad = C.createRadialGradient(x - S(2, W, H) * sc, y - S(2, W, H) * sc, 0, x, y, S(7.5, W, H) * sc)
    goldGrad.addColorStop(0, '#fffdf0')
    goldGrad.addColorStop(0.3, '#ffd54f')
    goldGrad.addColorStop(0.9, '#f57f17')
    goldGrad.addColorStop(1, '#e65100')

    C.shadowBlur = hovered ? 25 : 12; C.shadowColor = '#ffd54f'
    C.fillStyle = goldGrad; C.beginPath(); C.arc(x, y, S(7.5, W, H) * sc * pulse, 0, Math.PI * 2); C.fill()
    C.restore()
  }

  const drawLeaf = (C, x, y, angle, size, color) => {
    if (size <= 0) return
    C.save()
    C.translate(x, y)
    C.rotate(angle)
    C.fillStyle = color
    C.shadowBlur = 10
    C.shadowColor = color
    C.beginPath()
    C.moveTo(0, 0)
    C.quadraticCurveTo(size * 1.5, size * 0.8, size * 3, 0)
    C.quadraticCurveTo(size * 1.5, -size * 0.8, 0, 0)
    C.fill()
    C.restore()
  }

  const drawCard = (C, W, H, x, y, idx, prog, hoveredCard, t) => {
    const hov = hoveredCard === idx
    const scl = (hov ? 1.12 : 1) * prog
    const w = S(148, W, H) * scl, h = S(58, W, H) * scl
    const col = projects[idx].color, name = projects[idx].name, r = S(10, W, H) * scl
    C.save(); C.globalAlpha = prog * (hov ? 1 : 0.88); C.shadowBlur = hov ? 35 : 14; C.shadowColor = col
    C.beginPath()
    C.moveTo(x - w / 2 + r, y - h / 2); C.lineTo(x + w / 2 - r, y - h / 2)
    C.arcTo(x + w / 2, y - h / 2, x + w / 2, y - h / 2 + r, r)
    C.lineTo(x + w / 2, y + h / 2 - r); C.arcTo(x + w / 2, y + h / 2, x + w / 2 - r, y + h / 2, r)
    C.lineTo(x - w / 2 + r, y + h / 2); C.arcTo(x - w / 2, y + h / 2, x - w / 2, y + h / 2 - r, r)
    C.lineTo(x - w / 2, y - h / 2 + r); C.arcTo(x - w / 2, y - h / 2, x - w / 2 + r, y - h / 2, r)
    C.closePath()

    // Glassmorphism vertical gradient background
    const glassGrad = C.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2)
    glassGrad.addColorStop(0, 'rgba(5, 20, 50, 0.92)')
    glassGrad.addColorStop(0.5, 'rgba(2, 10, 30, 0.95)')
    glassGrad.addColorStop(1, 'rgba(1, 4, 15, 0.98)')
    C.fillStyle = glassGrad; C.fill()

    // Diagonal shimmer reflection on hover
    if (hov) {
      C.save()
      C.clip()
      C.strokeStyle = 'rgba(255,255,255,0.08)'
      C.lineWidth = S(20, W, H)
      const refX = x - w + ((t * 80) % (w * 3.5))
      C.beginPath()
      C.moveTo(refX, y - h)
      C.lineTo(refX + w, y + h)
      C.stroke()
      C.restore()
    }

    C.strokeStyle = col + (hov ? 'cc' : '55'); C.lineWidth = hov ? S(1.5, W, H) : S(0.8, W, H); C.stroke()
    C.fillStyle = col; C.globalAlpha = prog * (hov ? 0.9 : 0.6)
    C.fillRect(x - w / 2 + r, y - h / 2, w - r * 2, S(2.5, W, H) * scl)
    C.globalAlpha = prog; C.fillStyle = col; C.shadowBlur = hov ? 8 : 0; C.shadowColor = col
    C.font = `${hov ? '500 ' : '400 '}${S(11.5, W, H) * scl}px 'Space Grotesk',sans-serif`
    C.textAlign = 'center'; C.fillText(name, x, y + S(4, W, H) * scl)
    if (hov) {
      C.globalAlpha = prog * 0.5; C.fillStyle = '#fff'
      C.font = `300 ${S(9, W, H) * scl}px 'Space Grotesk',sans-serif`
      C.fillText(projects[idx].techs.slice(0, 3).join(' · '), x, y + S(18, W, H) * scl)
    }
    C.restore()
  }

  const drawBranches = (C, W, H, mx, my, gp, t, hoveredCard, cardData) => {
    if (gp < 0.48) return
    branchDefs.forEach((b, i) => {
      const bp = easeInOut(Math.min((gp - b.startDelay) / 0.15, 1))
      if (bp <= 0) { cardData[i].visible = false; return }
      const tpFactor = Math.min((gp - 0.2) / 0.3, 1)
      const bx1 = CX(0, W, H, mx), by1 = CY(-100, W, H, my) - S(b.startY, W, H) * tpFactor
      const bx2 = CX(b.endX * bp, W, H, mx)
      const by2 = CY(-100, W, H, my) - S(b.startY + (b.endY - b.startY) * bp, W, H) * tpFactor
      const cpx = CX(b.cpX, W, H, mx), cpy = CY(-100, W, H, my) - S(b.cpY, W, H) * tpFactor
      const glowing = hoveredCard === i

      // Thick base glow branch line
      C.save(); C.shadowBlur = glowing ? 30 : 10; C.shadowColor = projects[i].color
      const bGrad = C.createLinearGradient(bx1, by1, bx2, by2)
      bGrad.addColorStop(0, '#1e88e5'); bGrad.addColorStop(1, projects[i].color)
      C.strokeStyle = bGrad; C.lineWidth = S(glowing ? 5.5 : 4 - i * 0.25, W, H); C.lineCap = 'round'
      C.beginPath(); C.moveTo(bx1, by1); C.quadraticCurveTo(cpx, cpy, bx2, by2); C.stroke(); C.restore()

      // Inner thin neon core line
      C.save()
      C.strokeStyle = glowing ? '#ffffff' : 'rgba(255,255,255,0.75)'
      C.lineWidth = S(glowing ? 1.5 : 0.8, W, H)
      C.shadowBlur = glowing ? 10 : 3
      C.shadowColor = projects[i].color
      C.lineCap = 'round'
      C.beginPath(); C.moveTo(bx1, by1); C.quadraticCurveTo(cpx, cpy, bx2, by2); C.stroke()
      C.restore()

      // Draw leaves along the branch
      const leafPositions = [0.3, 0.5, 0.7]
      leafPositions.forEach((u, idx) => {
        if (bp > u) {
          const lp = Math.min((bp - u) / 0.15, 1)
          const { x: lx, y: ly, angle: la } = getQuadPointAndTangent(u, { x: bx1, y: by1 }, { x: cpx, y: cpy }, { x: bx2, y: by2 })
          const side = idx % 2 === 0 ? 1 : -1
          const leafAngle = la + side * 0.8
          const leafColor = idx % 2 === 0 ? projects[i].color : '#66bb6a'
          drawLeaf(C, lx, ly, leafAngle, S(5.5, W, H) * lp, leafColor)
        }
      })

      // Draw twigs branching off
      const twigPositions = [0.4, 0.65]
      twigPositions.forEach((u, idx) => {
        if (bp > u) {
          const twigProgress = Math.min((bp - u) / 0.15, 1)
          const { x: tx1, y: ty1, angle: la } = getQuadPointAndTangent(u, { x: bx1, y: by1 }, { x: cpx, y: cpy }, { x: bx2, y: by2 })
          const side = idx % 2 === 0 ? 1 : -1

          const twigLength = S(22, W, H) * twigProgress
          const tx2 = tx1 + Math.cos(la + side * 0.9) * twigLength
          const ty2 = ty1 + Math.sin(la + side * 0.9) * twigLength
          const tcpx = tx1 + Math.cos(la + side * 0.45) * twigLength * 0.6
          const tcpy = ty1 + Math.sin(la + side * 0.45) * twigLength * 0.6

          C.save()
          C.shadowBlur = glowing ? 15 : 6
          C.shadowColor = projects[i].color
          C.strokeStyle = projects[i].color
          C.lineWidth = S(glowing ? 2.5 : 1.5, W, H)
          C.lineCap = 'round'
          C.beginPath(); C.moveTo(tx1, ty1); C.quadraticCurveTo(tcpx, tcpy, tx2, ty2); C.stroke()
          C.restore()

          C.save()
          C.strokeStyle = glowing ? '#ffffff' : 'rgba(255,255,255,0.7)'
          C.lineWidth = S(0.6, W, H)
          C.lineCap = 'round'
          C.beginPath(); C.moveTo(tx1, ty1); C.quadraticCurveTo(tcpx, tcpy, tx2, ty2); C.stroke()
          C.restore()

          if (twigProgress > 0.8) {
            const lp = Math.min((twigProgress - 0.8) / 0.2, 1)
            const leafAngle = la + side * 0.9 + Math.PI / 4
            drawLeaf(C, tx2, ty2, leafAngle, S(4.5, W, H) * lp, '#66bb6a')
          }
        }
      })

      if (bp > 0.8) {
        const fp = Math.min((bp - 0.8) / 0.2, 1)
        drawFlower(C, W, H, bx2, by2 - S(28, W, H) * fp, projects[i].color, fp, glowing, t)
        drawCard(C, W, H, bx2, by2, i, fp, hoveredCard, t)
        cardData[i].sx = bx2; cardData[i].sy = by2; cardData[i].visible = true
      } else {
        cardData[i].visible = false
      }
    })
  }

  const drawCrown = (C, W, H, mx, my, gp) => {
    if (gp < 0.82) return
    const cp = Math.min((gp - 0.82) / 0.18, 1)
    const trunkTop = CY(-100, W, H, my) - S(340, W, H)
    C.save(); C.globalAlpha = cp * 0.25
    const g = C.createRadialGradient(CX(0, W, H, mx), trunkTop, 0, CX(0, W, H, mx), trunkTop, S(130, W, H))
    g.addColorStop(0, '#00cbd6'); g.addColorStop(0.5, 'rgba(0,203,214,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)')
    C.fillStyle = g; C.fillRect(0, 0, W, H); C.restore()
  }

  const drawSparks = (C, W, H, sparks) => {
    sparks.forEach(s => {
      C.save()
      C.globalAlpha = s.alpha
      if (s.type === 'leaf') {
        drawLeaf(C, s.x, s.y, s.angle, s.size * S(1, W, H), s.color)
      } else {
        C.shadowBlur = s.size * 4
        C.shadowColor = s.color
        C.fillStyle = s.color
        C.beginPath()
        C.arc(s.x, s.y, s.size * S(1, W, H), 0, Math.PI * 2)
        C.fill()
      }
      C.restore()
    })
  }

  // ── Main animation loop ───────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    const C = canvas.getContext('2d')
    const st = stateRef.current

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const loop = () => {
      const W = canvas.width, H = canvas.height
      const { t, growProgress: gp, mouse: { x: mx, y: my }, hoveredCard, cardData, stars, energyOrbs, sparks } = st
      drawBg(C, W, H)
      drawStars(C, W, H, stars, t)
      drawGroundGlow(C, W, H, mx, my, gp)
      drawRoots(C, W, H, mx, my, gp)
      drawTrunk(C, W, H, mx, my, gp)
      drawEnergy(C, W, H, mx, my, gp, t, energyOrbs)
      drawBranches(C, W, H, mx, my, gp, t, hoveredCard, cardData)
      drawSeed(C, W, H, mx, my, gp, t)
      drawCrown(C, W, H, mx, my, gp)
      drawSparks(C, W, H, sparks)

      // Spawning sparks from growth tip & hovered cards
      if (gp > 0.2 && gp < 0.95 && Math.random() < 0.25) {
        const tpFactor = Math.min((gp - 0.2) / 0.3, 1)
        const trunkH = S(340, W, H) * tpFactor
        const bx = CX(0, W, H, mx)
        const by = CY(-100, W, H, my) - trunkH
        st.sparks.push({
          x: bx + (Math.random() - 0.5) * S(16, W, H),
          y: by,
          vx: (Math.random() - 0.5) * 0.4,
          vy: -0.2 - Math.random() * 0.5,
          size: Math.random() * 1.5 + 0.5,
          color: '#00cbd6',
          alpha: 1.0,
          life: 1.0,
          decay: 0.01 + Math.random() * 0.015
        })
      }

      if (hoveredCard >= 0) {
        const card = cardData[hoveredCard]
        if (card && card.visible && Math.random() < 0.45) {
          st.sparks.push({
            x: card.sx + (Math.random() - 0.5) * S(140, W, H),
            y: card.sy + (Math.random() - 0.5) * S(50, W, H),
            vx: (Math.random() - 0.5) * 0.4,
            vy: -0.3 - Math.random() * 0.5,
            size: Math.random() * 1.8 + 0.6,
            color: projects[hoveredCard].color,
            alpha: 1.0,
            life: 1.0,
            decay: 0.01 + Math.random() * 0.015
          })
        }
      }

      if (gp > 0.05 && Math.random() < 0.15) {
        const bx = CX(0, W, H, mx)
        const by = CY(-100, W, H, my)
        st.sparks.push({
          x: bx + (Math.random() - 0.5) * S(120, W, H),
          y: by + (Math.random() - 0.5) * S(20, W, H),
          vx: (Math.random() - 0.5) * 0.3,
          vy: -0.2 - Math.random() * 0.4,
          size: Math.random() * 1.2 + 0.4,
          color: '#81d4fa',
          alpha: 0.8,
          life: 1.0,
          decay: 0.006 + Math.random() * 0.008
        })
      }

      // Spawning falling leaves from fully bloomed flowers
      branchDefs.forEach((b, i) => {
        const bp = easeInOut(Math.min((gp - b.startDelay) / 0.15, 1))
        if (bp > 0.85 && Math.random() < 0.035) {
          const bx2 = CX(b.endX, W, H, mx)
          const by2 = CY(-100, W, H, my) - S(b.startY + (b.endY - b.startY), W, H)
          const fx = bx2
          const fy = by2 - S(28, W, H)
          st.sparks.push({
            x: fx + (Math.random() - 0.5) * S(10, W, H),
            y: fy,
            vx: (Math.random() - 0.5) * 0.2,
            vy: 0.3 + Math.random() * 0.4,
            size: Math.random() * 1.2 + 1.8,
            color: Math.random() > 0.4 ? '#66bb6a' : projects[i].color,
            alpha: 1.0,
            life: 1.0,
            decay: 0.003 + Math.random() * 0.004,
            type: 'leaf',
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 1.5 + Math.random() * 1.5,
            angle: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.04
          })
        }
      })

      st.sparks.forEach(s => {
        if (s.type === 'leaf') {
          s.y += s.vy * S(1, W, H)
          s.x += (s.vx + Math.sin(t * s.swaySpeed + s.swayPhase) * 0.45) * S(1, W, H)
          s.angle += s.rotSpeed
        } else {
          s.x += s.vx * S(1, W, H)
          s.y += s.vy * S(1, W, H)
        }
        s.life -= s.decay
        s.alpha = Math.max(s.life, 0)
      })
      st.sparks = st.sparks.filter(s => s.life > 0)

      st.t += 0.003
      st.growProgress = Math.min(st.growProgress + 0.0025, 1)
      st.raf = requestAnimationFrame(loop)
    }
    st.raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(st.raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // ── Mouse events ─────────────────────────
  const handleMouseMove = useCallback(e => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left, my = e.clientY - rect.top
    const st = stateRef.current
    st.mouse.x = (mx / canvas.width - 0.5) * 2
    st.mouse.y = -(my / canvas.height - 0.5) * 2
    let found = -1
    st.cardData.forEach((c, i) => {
      if (c.visible && mx > c.sx - 80 && mx < c.sx + 80 && my > c.sy - 40 && my < c.sy + 40) found = i
    })
    st.hoveredCard = found
    canvas.style.cursor = found >= 0 ? 'pointer' : 'default'
    if (tooltipRef.current) {
      if (found >= 0) {
        tooltipRef.current.style.opacity = '1'
        tooltipRef.current.style.left = (e.clientX + 12) + 'px'
        tooltipRef.current.style.top = (e.clientY - 40) + 'px'
      } else {
        tooltipRef.current.style.opacity = '0'
      }
    }
    // Calculate 3D tilt coordinates
    const tiltX = (my / rect.height - 0.5) * 12 // max 12 degrees
    const tiltY = -(mx / rect.width - 0.5) * 12 // max 12 degrees
    setHeroTilt({ x: tiltX, y: tiltY })
  }, [])

  const handleClick = useCallback(() => {
    const hov = stateRef.current.hoveredCard
    if (hov >= 0) onProjectClick(projects[hov])
  }, [onProjectClick])

  const handleLeave = useCallback(() => {
    stateRef.current.hoveredCard = -1
    if (canvasRef.current) canvasRef.current.style.cursor = 'default'
    if (tooltipRef.current) tooltipRef.current.style.opacity = '0'
    setHeroTilt({ x: 0, y: 0 })
  }, [])

  return (
    <section id="hero" className="relative w-full min-h-[110vh] sm:min-h-[100vh] overflow-hidden bg-black" style={{ zIndex: 1 }}>
      <style>{`
        @media (max-width: 768px) {
          .mobile-hero-container {
            position: absolute !important;
            top: 90px !important;            /* below navbar */
            bottom: 30px !important;
            height: auto !important;          /* occupy the full available height */
            transform: none !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important; 
            padding-top: 0 !important;
            padding-bottom: 0 !important;
            pointer-events: auto !important;
          }
          /* Ensure text and headings are slightly smaller on mobile */
          .mobile-hero-container h1 {
            font-size: clamp(1.8rem, 5.5vw, 2.5rem) !important;
            margin-bottom: 0.6rem !important;
          }
          .mobile-hero-container p {
            margin-bottom: 1rem !important;
            font-size: 13px !important;
            line-height: 1.5 !important;
          }
          /* Adjust spacing and align buttons side-by-side on mobile */
          .hero-buttons {
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            gap: 0.5rem !important;
            width: 100% !important;
          }
          .hero-buttons button {
            flex: 1 !important;
            padding: 0.75rem 0.25rem !important;
            font-size: 10.5px !important;
            white-space: nowrap !important;
            text-align: center !important;
          }
          .hero-stats {
            gap: 1.2rem !important;
            margin-top: auto !important; /* Push stats and brands to the bottom */
            padding-top: 1.5rem !important;
          }
          .hero-brands {
            margin-top: 1rem !important;
            gap: 1rem !important;
          }
        }
      `}</style>
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block transition-transform duration-300 ease-out"
        style={{
          zIndex: 5,
          transform: `perspective(1000px) rotateX(${-heroTilt.x * 0.3}deg) rotateY(${-heroTilt.y * 0.3}deg) scale(1.05)`
        }}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
        onMouseLeave={handleLeave}
      />

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 20 }}>
        {/* Hero content */}
        <div
          className="absolute mobile-hero-container top-1/2 left-[6%] lg:left-[8%] max-w-[90%] sm:max-w-[500px] lg:max-w-[460px] pt-16 lg:pt-0 transition-transform duration-300 ease-out pointer-events-auto"
          style={{
            transform: `perspective(1000px) translateY(-50%) rotateX(${heroTilt.x}deg) rotateY(${heroTilt.y}deg)`,
            transformStyle: 'preserve-3d'
          }}
        >
          <motion.p
            className="flex items-center gap-2 text-[10px] tracking-[5px] uppercase mb-5"
            style={{ color: '#00cbd6' }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          >
            <span className="inline-block w-6 h-px bg-[#00cbd6]" />
            Digital Innovation Studio
          </motion.p>

          <motion.h1
            className="font-sans text-[clamp(1.8rem,3.5vw,3rem)] font-extrabold tracking-tight leading-[1.15] text-white mb-5"
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 900 }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }}
          >
            Your One-Stop Solution<br />
            For All Your <em className="text-stroke-cyan not-italic font-extrabold">Business Needs</em>
          </motion.h1>

          <motion.p
            className="text-[clamp(13px,1.3vw,15px)] text-white/50 leading-[1.75] font-light mb-9"
            style={{ maxWidth: 420 }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
          >
            We build websites, software, mobile apps and enterprise solutions that help businesses grow and thrive in the digital era.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 flex-wrap pointer-events-auto hero-buttons"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}
          >
            <button
              className="text-[12px] font-medium tracking-[1.5px] uppercase px-8 py-4 rounded-full text-white border-none cursor-pointer transition-all duration-350 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg,#00cbd6,#0288d1)' }}
              onClick={() => window.dreamonixNavigate?.('contact')}
            >
              Start Project
            </button>
            <button
              className="text-[12px] font-medium tracking-[1.5px] uppercase px-8 py-4 rounded-full text-white/75 cursor-pointer transition-all duration-350 hover:border-[#00cbd6] hover:text-[#00cbd6] hover:-translate-y-0.5"
              style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)' }}
              onClick={() => window.dreamonixNavigate?.('portfolio')}
            >
              Explore Portfolio
            </button>
          </motion.div>

          <motion.div
            className="flex gap-8 mt-10 pt-8 border-t hero-stats"
            style={{ borderColor: 'rgba(255,255,255,0.08)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <span className="block text-[clamp(18px,2.2vw,24px)] font-sans text-white font-extrabold tracking-tight">99%</span>
              <span className="block text-[8px] uppercase tracking-[1.5px] text-white/45 mt-1 font-medium">Success Rate</span>
            </div>
            <div>
              <span className="block text-[clamp(18px,2.2vw,24px)] font-sans text-white font-extrabold tracking-tight">50+</span>
              <span className="block text-[8px] uppercase tracking-[1.5px] text-white/45 mt-1 font-medium">Delivered</span>
            </div>
            <div>
              <span className="block text-[clamp(18px,2.2vw,24px)] font-sans text-white font-extrabold tracking-tight">12</span>
              <span className="block text-[8px] uppercase tracking-[1.5px] text-white/45 mt-1 font-medium">Design Awards</span>
            </div>
          </motion.div>

          <motion.div
            className="mt-8 opacity-45 flex flex-wrap items-center gap-x-5 gap-y-2 hero-brands"
            initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ duration: 0.5, delay: 0.25 }}
          >
            <span className="text-[8px] uppercase tracking-[2px] text-white/45 font-medium">Partnering with:</span>
            {['Stripe', 'Vercel', 'AWS', 'Figma'].map(brand => (
              <span key={brand} className="text-[10px] tracking-[2px] font-sans font-semibold text-white/60 hover:text-[#00cbd6] cursor-default transition-colors uppercase">{brand}</span>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute hidden md:flex flex-col items-center gap-2 hero-scroll-indicator"
          style={{ bottom: 36, right: 40 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="scroll-pulse w-px h-12" style={{ background: 'linear-gradient(to bottom,transparent,rgba(0,203,214,0.6))' }} />
          <p className="text-[9px] tracking-[3px] uppercase" style={{ color: 'rgba(255,255,255,0.25)', writingMode: 'vertical-rl' }}>Scroll</p>
        </motion.div>
      </div>

      {/* Tooltip */}
      <div
        ref={tooltipRef}
        className="fixed z-50 pointer-events-none transition-opacity duration-200"
        style={{ opacity: 0 }}
      >
        <div
          className="text-[11px] tracking-[1px] px-4 py-2 rounded-xl whitespace-nowrap"
          style={{ background: 'rgba(5,15,40,0.95)', border: '1px solid rgba(0,203,214,0.25)', color: 'rgba(255,255,255,0.6)' }}
        >
          Click to view project ↗
        </div>
      </div>
    </section>
  )
}
