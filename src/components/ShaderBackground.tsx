import { useEffect, useRef } from 'react'
import styles from './ShaderBackground.module.css'

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_intensity;

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 st = vec2(uv.x * aspect, uv.y);

    // Natural, softly-spaced concentric ripples expanding outward from the center
    vec2 center = vec2(0.5 * aspect, 0.5);
    float dist = length(st - center);

    float primary = sin(dist * 11.0 - u_time * 1.05) * 0.5 + 0.5;
    float secondary = sin(dist * 5.5 - u_time * 0.72 + 1.1) * 0.5 + 0.5;
    float wave = mix(pow(primary, 1.8), secondary, 0.35);

    // Balanced crest: bright, airy, and clearly visible without darkening the canvas
    float crest = smoothstep(0.46, 0.92, wave);
    float radialFade = exp(-dist * 0.85);

    // Airy brand light-mode palette: #FFFFFF -> #EFF6FF -> #D8E9FF -> #93C5FD
    vec3 white = vec3(1.0, 1.0, 1.0);
    vec3 iceBlue = vec3(0.937, 0.965, 1.0);     // #EFF6FF
    vec3 skyBlue = vec3(0.847, 0.914, 1.0);     // #D8E9FF
    vec3 softCobalt = vec3(0.576, 0.773, 0.992); // #93C5FD

    vec3 col = mix(white, iceBlue, wave * radialFade * 0.9);
    col = mix(col, skyBlue, crest * radialFade * 0.8);
    col = mix(col, softCobalt, pow(crest, 2.0) * radialFade * 0.36);

    float verticalFade = smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.86, uv.y);
    col = mix(white, col, u_intensity * verticalFade);

    gl_FragColor = vec4(col, 1.0);
  }
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (shader === null) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

interface ShaderBackgroundProps {
  intensity?: number
}

function ShaderBackground({ intensity = 0.95 }: ShaderBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas === null) return

    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false })
    if (gl === null) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (vs === null || fs === null) return

    const program = gl.createProgram()
    if (program === null) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      return
    }

    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const posLoc = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const resLoc = gl.getUniformLocation(program, 'u_resolution')
    const timeLoc = gl.getUniformLocation(program, 'u_time')
    const intensityLoc = gl.getUniformLocation(program, 'u_intensity')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr))
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    let rafId = 0
    let isVisible = true
    let isTabActive = !document.hidden
    const start = performance.now()

    const render = (now: number) => {
      rafId = 0
      resize()
      gl.uniform2f(resLoc, canvas.width, canvas.height)
      gl.uniform1f(timeLoc, reducedMotion ? 0 : (now - start) / 1000)
      gl.uniform1f(intensityLoc, intensity)
      gl.drawArrays(gl.TRIANGLES, 0, 6)

      if (!reducedMotion && isVisible && isTabActive) {
        rafId = window.requestAnimationFrame(render)
      }
    }

    const startLoop = () => {
      if (rafId === 0 && isVisible && isTabActive) {
        rafId = window.requestAnimationFrame(render)
      }
    }

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    // Pause GPU rendering when canvas is scrolled offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry === undefined) return
        isVisible = entry.isIntersecting
        if (isVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0 },
    )
    observer.observe(canvas)

    // Pause GPU rendering when browser tab is hidden
    const onVisibilityChange = () => {
      isTabActive = !document.hidden
      if (isTabActive) {
        startLoop()
      } else {
        stopLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    startLoop()

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('resize', resize)
      stopLoop()
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [intensity])

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
}

export default ShaderBackground
