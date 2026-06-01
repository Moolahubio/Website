import { useEffect, useRef } from "react"

type CoinKind = "GHS" | "NGN" | "USDC"
type Phase = "fill" | "shake" | "burst" | "reset"

type FallingCoin = {
  kind: CoinKind
  x: number
  y: number
  vx: number
  vy: number
  rotation: number
  vr: number
  radius: number
  settled: boolean
}

type BurstParticle = {
  kind: CoinKind | "USD"
  x: number
  y: number
  vx: number
  vy: number
  rotation: number
  vr: number
  life: number
  size: number
}

const COIN_KINDS: CoinKind[] = ["GHS", "NGN", "USDC"]

const JAR = {
  centerX: 0.52,
  centerY: 0.56,
  width: 0.34,
  height: 0.48,
  neck: 0.18,
}

const PHASE_MS = {
  fill: 5200,
  shake: 700,
  burst: 1900,
  reset: 900,
}

function pickCoinKind(): CoinKind {
  return COIN_KINDS[Math.floor(Math.random() * COIN_KINDS.length)]
}

function coinColor(kind: CoinKind | "USD") {
  switch (kind) {
    case "GHS":
      return { fill: "#D4A853", stroke: "#9A7428", text: "GH₵" }
    case "NGN":
      return { fill: "#0E9E6E", stroke: "#0A7350", text: "₦" }
    case "USDC":
      return { fill: "#2775CA", stroke: "#1A4F8C", text: "$" }
    case "USD":
      return { fill: "#0E9E6E", stroke: "#0A7350", text: "$" }
  }
}

function isDarkTheme() {
  return document.documentElement.classList.contains("dark")
}

function drawCoin(
  ctx: CanvasRenderingContext2D,
  kind: CoinKind | "USD",
  x: number,
  y: number,
  radius: number,
  rotation: number,
  alpha = 1,
) {
  const { fill, stroke, text } = coinColor(kind)
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.globalAlpha = alpha

  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.fillStyle = fill
  ctx.fill()
  ctx.lineWidth = Math.max(1.5, radius * 0.12)
  ctx.strokeStyle = stroke
  ctx.stroke()

  ctx.fillStyle = "#FFFFFF"
  ctx.font = `700 ${Math.max(10, radius * 0.95)}px "Source Sans 3", sans-serif`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(text, 0, 1)
  ctx.restore()
}

function drawJar(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  fillLevel: number,
  shake = 0,
) {
  const cx = w * JAR.centerX + shake
  const cy = h * JAR.centerY
  const jarW = w * JAR.width
  const jarH = h * JAR.height
  const neckW = w * JAR.neck

  const bodyTop = cy - jarH * 0.34
  const bodyBottom = cy + jarH * 0.46
  const neckTop = bodyTop - jarH * 0.12
  const stroke = isDarkTheme() ? "#E8EFEB" : "#0C1512"

  ctx.save()

  ctx.beginPath()
  ctx.moveTo(cx - neckW / 2, neckTop)
  ctx.lineTo(cx + neckW / 2, neckTop)
  ctx.lineTo(cx + jarW / 2, bodyTop)
  ctx.quadraticCurveTo(cx + jarW / 2, bodyBottom, cx, bodyBottom)
  ctx.quadraticCurveTo(cx - jarW / 2, bodyBottom, cx - jarW / 2, bodyTop)
  ctx.closePath()

  ctx.fillStyle = isDarkTheme()
    ? "rgba(21, 40, 33, 0.65)"
    : "rgba(230, 245, 239, 0.55)"
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = stroke
  ctx.stroke()

  const fillTop = bodyBottom - (bodyBottom - bodyTop) * fillLevel
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(cx - neckW / 2, neckTop)
  ctx.lineTo(cx + neckW / 2, neckTop)
  ctx.lineTo(cx + jarW / 2, bodyTop)
  ctx.quadraticCurveTo(cx + jarW / 2, bodyBottom, cx, bodyBottom)
  ctx.quadraticCurveTo(cx - jarW / 2, bodyBottom, cx - jarW / 2, bodyTop)
  ctx.closePath()
  ctx.clip()

  const gradient = ctx.createLinearGradient(0, fillTop, 0, bodyBottom)
  gradient.addColorStop(0, "rgba(14, 158, 110, 0.35)")
  gradient.addColorStop(1, "rgba(14, 158, 110, 0.78)")
  ctx.fillStyle = gradient
  ctx.fillRect(cx - jarW, fillTop, jarW * 2, bodyBottom - fillTop)
  ctx.restore()
  ctx.restore()
}

function spawnBurst(cx: number, cy: number, w: number, h: number): BurstParticle[] {
  const particles: BurstParticle[] = []
  const kinds: Array<CoinKind | "USD"> = [
    "GHS",
    "NGN",
    "USDC",
    "USD",
    "USD",
    "GHS",
    "NGN",
    "USDC",
    "USD",
  ]

  for (let i = 0; i < 48; i++) {
    const angle = (Math.PI * 2 * i) / 48 + Math.random() * 0.4
    const speed = Math.max(w, h) * (0.005 + Math.random() * 0.011)
    particles.push({
      kind: kinds[i % kinds.length],
      x: cx + (Math.random() - 0.5) * w * 0.03,
      y: cy + (Math.random() - 0.5) * h * 0.03,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - h * 0.004,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      life: 1,
      size: Math.max(w, h) * (0.018 + Math.random() * 0.016),
    })
  }

  return particles
}

export function SavingsJarAnimation({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let running = true
    let width = 0
    let height = 0
    let dpr = 1

    let phase: Phase = "fill"
    let phaseStart = performance.now()
    let lastSpawn = 0
    let fillLevel = 0
    let shakeOffset = 0
    let falling: FallingCoin[] = []
    let burst: BurstParticle[] = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = wrap.clientWidth
      height = wrap.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const setPhase = (next: Phase, now: number) => {
      phase = next
      phaseStart = now
    }

    const jarBounds = () => {
      const cx = width * JAR.centerX
      const cy = height * JAR.centerY
      const jarW = width * JAR.width
      const jarH = height * JAR.height
      return {
        cx,
        cy,
        left: cx - jarW * 0.42,
        right: cx + jarW * 0.42,
        top: cy - jarH * 0.18,
        bottom: cy + jarH * 0.44,
      }
    }

    const spawnCoin = () => {
      const bounds = jarBounds()
      falling.push({
        kind: pickCoinKind(),
        x: bounds.cx + (Math.random() - 0.5) * width * 0.06,
        y: height * 0.04,
        vx: (Math.random() - 0.5) * width * 0.001,
        vy: height * 0.0016,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.08,
        radius: Math.max(width, height) * (0.022 + Math.random() * 0.01),
        settled: false,
      })
    }

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      drawJar(ctx, width, height, 0.72, 0)
      const bounds = jarBounds()
      drawCoin(ctx, "GHS", bounds.cx - 36, bounds.cy - 10, 22, -0.2)
      drawCoin(ctx, "NGN", bounds.cx + 34, bounds.cy + 8, 20, 0.35)
      drawCoin(ctx, "USDC", bounds.cx, bounds.cy - 38, 21, 0.1)
    }

    const tick = (now: number) => {
      if (!running) return

      if (reducedMotion) {
        drawStatic()
        raf = requestAnimationFrame(tick)
        return
      }

      const phaseElapsed = now - phaseStart

      if (phase === "fill") {
        if (now - lastSpawn > 380) {
          spawnCoin()
          lastSpawn = now
        }
        fillLevel = Math.min(1, fillLevel + 0.004)
        if (phaseElapsed >= PHASE_MS.fill) {
          fillLevel = 1
          setPhase("shake", now)
        }
      } else if (phase === "shake") {
        shakeOffset = Math.sin(now * 0.045) * width * 0.014
        if (phaseElapsed >= PHASE_MS.shake) {
          const bounds = jarBounds()
          burst = spawnBurst(bounds.cx, bounds.cy, width, height)
          falling = []
          setPhase("burst", now)
        }
      } else if (phase === "burst") {
        shakeOffset = 0
        burst = burst
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + height * 0.00011,
            vx: p.vx * 0.998,
            rotation: p.rotation + p.vr,
            life: p.life - 0.011,
          }))
          .filter((p) => p.life > 0)

        if (phaseElapsed >= PHASE_MS.burst) {
          setPhase("reset", now)
        }
      } else if (phase === "reset") {
        fillLevel = Math.max(0, fillLevel - 0.045)
        burst = burst
          .map((p) => ({ ...p, life: p.life - 0.02 }))
          .filter((p) => p.life > 0)
        if (phaseElapsed >= PHASE_MS.reset) {
          fillLevel = 0
          falling = []
          burst = []
          shakeOffset = 0
          setPhase("fill", now)
          lastSpawn = now
        }
      }

      const bounds = jarBounds()

      falling = falling
        .map((coin) => {
          if (coin.settled) return coin
          let { x, y, vy, vx } = coin
          vy += height * 0.00042
          x += vx
          y += vy

          const floor = bounds.bottom - fillLevel * (bounds.bottom - bounds.top)
          if (y + coin.radius > floor) {
            y = floor - coin.radius
            vy *= -0.18
            vx *= 0.55
            if (Math.abs(vy) < height * 0.0007) {
              return { ...coin, x, y, vy: 0, vx: 0, settled: true }
            }
          }

          if (x - coin.radius < bounds.left || x + coin.radius > bounds.right) {
            vx *= -0.55
            x = Math.max(
              bounds.left + coin.radius,
              Math.min(bounds.right - coin.radius, x),
            )
          }

          return {
            ...coin,
            x,
            y,
            vy,
            vx,
            rotation: coin.rotation + coin.vr,
          }
        })
        .filter((coin) => coin.y < height + 40)

      ctx.clearRect(0, 0, width, height)
      drawJar(ctx, width, height, fillLevel, shakeOffset)

      for (const coin of falling) {
        drawCoin(ctx, coin.kind, coin.x, coin.y, coin.radius, coin.rotation)
      }

      for (const particle of burst) {
        drawCoin(
          ctx,
          particle.kind,
          particle.x,
          particle.y,
          particle.size,
          particle.rotation,
          particle.life,
        )
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    phaseStart = performance.now()
    lastSpawn = performance.now()
    raf = requestAnimationFrame(tick)

    const observer = new ResizeObserver(resize)
    observer.observe(wrap)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      className={`relative h-full min-h-[22rem] w-full ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
