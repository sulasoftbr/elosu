"use client";

import { useEffect, useRef } from "react";
import { Marca } from "./logo";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

// Raymarching de dos eslabones de cadena. `folga` va de 1 (flojos) a 0 (tensos).
const FRAG = `
precision highp float;
uniform vec2 res;
uniform vec2 giro;
uniform float folga;

const float LE = .46, R1 = .52, R2 = .185;
const vec3 IPE = vec3(1., .545, .03);
const vec3 MATA = vec3(.012, .2, .1);

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float elo(vec3 p) {
  vec3 q = vec3(p.x, max(abs(p.y) - LE, 0.), p.z);
  return length(vec2(length(q.xy) - R1, q.z)) - R2;
}

vec2 cena(vec3 p) {
  p.xy *= rot(.62);
  p.xz *= rot(giro.x);
  p.yz *= rot(giro.y);
  float o = LE + R1 - R2 - .01 - .34 * folga;
  vec3 b = p - vec3(0., o, 0.);
  b.xz *= rot(1.5708 - .5 * folga);
  float da = elo(p + vec3(0., o, 0.)), db = elo(b);
  return da < db ? vec2(da, 0.) : vec2(db, 1.);
}

vec3 normal(vec3 p) {
  vec2 e = vec2(.0012, -.0012);
  return normalize(e.xyy * cena(p + e.xyy).x + e.yyx * cena(p + e.yyx).x +
                   e.yxy * cena(p + e.yxy).x + e.xxx * cena(p + e.xxx).x);
}

float sombra(vec3 p, vec3 l) {
  float s = 1., t = .04;
  for (int i = 0; i < 22; i++) {
    float d = cena(p + l * t).x;
    s = min(s, 7. * d / t);
    t += clamp(d, .03, .25);
    if (s < .01 || t > 3.) break;
  }
  return clamp(s, 0., 1.);
}

float oclusao(vec3 p, vec3 n) {
  float o = 0.;
  for (int i = 1; i < 5; i++) {
    float h = .07 * float(i);
    o += (h - cena(p + n * h).x) / float(i);
  }
  return clamp(1. - 1.5 * o, 0., 1.);
}

void main() {
  vec2 uv = (2. * gl_FragCoord.xy - res) / min(res.x, res.y);
  vec3 ro = vec3(0., 0., 7.), rd = normalize(vec3(uv * .34, -1.));
  float px = .68 / min(res.x, res.y);
  float t = 4.5, perto = 1e3, tp = t;
  bool hit = false;
  for (int i = 0; i < 80; i++) {
    float d = cena(ro + rd * t).x;
    if (d / t < perto) { perto = d / t; tp = t; }
    if (d < .0008) { hit = true; break; }
    t += d;
    if (t > 9.5) break;
  }
  float alfa = hit ? 1. : clamp(1. - perto / px, 0., 1.);
  if (alfa <= 0.) { gl_FragColor = vec4(0.); return; }

  vec3 p = ro + rd * tp, n = normal(p), v = -rd, l = normalize(vec3(-.45, .85, .65));
  vec3 cor = cena(p).y < .5 ? IPE : MATA;
  float dif = clamp(dot(n, l) * .75 + .25, 0., 1.);
  float ao = oclusao(p, n);
  float fres = pow(1. - clamp(dot(n, v), 0., 1.), 4.);
  vec3 r = reflect(rd, n);
  // Dos ventanas de luz suaves, como en un estudio
  float luz = smoothstep(.62, .95, dot(r, l)) + .45 * smoothstep(.55, .95, dot(r, normalize(vec3(.9, -.1, .4))));
  float s = mix(.3, 1., sombra(p + n * .01, l));
  vec3 c = cor * (.34 + .95 * dif * s) * mix(.45, 1., ao);
  c += vec3(1., .98, .94) * luz * (.1 + .35 * fres) * s;
  c += mix(cor, vec3(1.), .5) * fres * .28 * ao;
  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  gl_FragColor = vec4(c * alfa, alfa);
}`;

function iniciar(canvas: HTMLCanvasElement): (() => void) | null {
  // Sin GPU real devuelve null y se muestra la marca plana
  const gl = canvas.getContext("webgl", {
    failIfMajorPerformanceCaveat: true,
    antialias: false,
  });
  if (!gl) return null;

  const prog = gl.createProgram();
  for (const [tipo, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const sh = gl.createShader(tipo);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  const pos = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, "res");
  const uGiro = gl.getUniformLocation(prog, "giro");
  const uFolga = gl.getUniformLocation(prog, "folga");

  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alvo = { x: 0, y: 0 };
  const atual = { x: 0, y: 0 };
  let inicio = 0;
  let raf = 0;

  // Solo dibuja mientras algo se mueve: en reposo no gasta batería
  function quadro(agora: number) {
    raf = 0;
    inicio ||= agora;
    const t = quieto ? 1 : Math.min((agora - inicio) / 1800, 1);
    const folga = Math.pow(1 - t, 4);
    atual.x += (alvo.x - atual.x) * 0.07;
    atual.y += (alvo.y - atual.y) * 0.07;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(uRes, canvas.width, canvas.height);
    gl!.uniform2f(uGiro, 0.72 + atual.x - folga * 1.1, 0.12 + atual.y);
    gl!.uniform1f(uFolga, folga);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    const falta = Math.abs(alvo.x - atual.x) + Math.abs(alvo.y - atual.y);
    if (t < 1 || falta > 0.001) pedir();
  }
  function pedir() {
    raf ||= requestAnimationFrame(quadro);
  }

  let ponteiro = { x: 0, y: 0 };
  function mirar() {
    if (quieto || scrollY > innerHeight * 1.2) return;
    alvo.x = ponteiro.x * 0.35 + (scrollY / innerHeight) * 1.1;
    alvo.y = ponteiro.y * 0.15;
    pedir();
  }
  function mover(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    ponteiro = {
      x: (e.clientX / innerWidth) * 2 - 1,
      y: (e.clientY / innerHeight) * 2 - 1,
    };
    mirar();
  }

  const ro = new ResizeObserver(() => {
    // Mínimo 1.5: suaviza el borde donde un eslabón pasa sobre el otro
    const escala = Math.min(Math.max(devicePixelRatio, 1.5), 1.75);
    canvas.width = Math.min(canvas.clientWidth * escala, 1200);
    canvas.height = Math.min(canvas.clientHeight * escala, 1200);
    pedir();
  });
  ro.observe(canvas);
  addEventListener("pointermove", mover, { passive: true });
  addEventListener("scroll", mirar, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    removeEventListener("pointermove", mover);
    removeEventListener("scroll", mirar);
  };
}

export function Elos({ className = "" }: { className?: string }) {
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const div = caixa.current!;
    const canvas = div.querySelector("canvas")!;
    const parar = iniciar(canvas);
    const plano = () => (div.dataset.plano = "");
    if (!parar) plano();
    canvas.addEventListener("webglcontextlost", plano);
    return () => {
      parar?.();
      canvas.removeEventListener("webglcontextlost", plano);
    };
  }, []);

  return (
    <div ref={caixa} aria-hidden className={`group aspect-square ${className}`}>
      <canvas className="size-full group-data-plano:hidden" />
      <Marca className="hidden size-full p-[12%] group-data-plano:block" />
    </div>
  );
}
