import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface HeroShaderCanvasProps {
  paused: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 mouseOffset = (u_mouse - 0.5) * vec2(aspect, 1.0);

    float t = u_time * 0.14;
    float distToMouse = length(p - mouseOffset);
    float mouseField = exp(-distToMouse * 2.4);

    vec2 q = vec2(
      fbm(p * 1.55 + vec2(t * 0.5, -t * 0.35)),
      fbm(p * 1.55 + vec2(-t * 0.4, t * 0.45) + 4.2)
    );

    float field = fbm(p * 1.85 + q * 1.35 + mouseField * 0.35);

    // Topographic contour lines
    float contours = abs(fract(field * 10.5) - 0.5);
    float line = 1.0 - smoothstep(0.012, 0.055, contours);

    // Subtle secondary harmonic contour
    float contoursFine = abs(fract(field * 21.0 + 0.25) - 0.5);
    float fineLine = 1.0 - smoothstep(0.008, 0.038, contoursFine);

    // Strict obsidian + deep slate + signal cyan + trace amber palette (no violet)
    vec3 obsidian = vec3(0.027, 0.031, 0.039);
    vec3 deepSlate = vec3(0.039, 0.086, 0.157);
    vec3 cyan = vec3(0.220, 0.741, 0.973);
    vec3 amber = vec3(0.976, 0.451, 0.086);

    vec3 col = mix(obsidian, deepSlate, smoothstep(0.25, 0.85, field) * 0.65);

    // Glowing cyan filaments along contours
    float cyanIntensity = line * (0.28 + 0.45 * mouseField);
    col += cyan * cyanIntensity;
    col += cyan * fineLine * 0.07;

    // Warm amber trace strictly localized near pointer/crests
    float amberCrest = smoothstep(0.68, 0.92, field) * line * (0.18 + 0.45 * mouseField);
    col += amber * amberCrest;

    // Soft radial vignette to keep typography crisp
    float vignette = smoothstep(1.35, 0.22, length(p));
    col *= mix(0.42, 1.0, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function HeroShaderCanvas({ paused }: HeroShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [fallbackActive, setFallbackActive] = useState(false);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallbackActive(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackActive(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackActive(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallbackActive(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');

    const targetMouse = { x: 0.65, y: 0.45 };
    const currentMouse = { x: 0.65, y: 0.45 };

    const updateSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);
    updateSize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouse.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouse.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    let elapsed = 4.2;
    let lastTs = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      if (!pausedRef.current && !prefersReducedMotion) {
        elapsed += dt;
      }

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, currentMouse.x, currentMouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [prefersReducedMotion]);

  if (fallbackActive) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-arch-grid"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 55% at 70% 35%, rgba(56, 189, 248, 0.16), transparent 70%), radial-gradient(ellipse 45% 45% at 25% 70%, rgba(249, 115, 22, 0.08), transparent 70%)',
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}
