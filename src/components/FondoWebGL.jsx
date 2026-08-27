import { useEffect, useRef, useState } from 'react';
import { sinMovimiento } from '../lib/movimiento.js';

/**
 * Retícula de líneas en WebGL detrás del encabezado.
 * Una malla que ondula lento, como un plano topográfico.
 * Three.js se carga de forma diferida y todo el efecto se apaga
 * si no hay WebGL, si la pantalla es chica o si el sistema pide
 * menos movimiento.
 */

const hayWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
};

const VERTEX = `
  uniform float uTiempo;
  varying float vAltura;
  varying float vProfundidad;

  // suma de senos: ondulación suave sin importar una función de ruido completa
  float onda(vec2 p, float t) {
    return sin(p.x * 0.9 + t) * 0.55
         + sin(p.y * 1.25 - t * 0.7) * 0.42
         + sin((p.x + p.y) * 0.62 + t * 0.45) * 0.3;
  }

  void main() {
    vec3 pos = position;
    float h = onda(pos.xy, uTiempo) * 0.72;
    pos.z += h;

    vAltura = h;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vProfundidad = clamp((-mv.z - 3.0) / 14.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT = `
  precision mediump float;
  uniform vec3 uBase;
  uniform vec3 uCresta;
  varying float vAltura;
  varying float vProfundidad;

  void main() {
    // solo las crestas se tiñen; el resto queda gris
    float cresta = smoothstep(0.28, 0.72, vAltura);
    vec3 color = mix(uBase, uCresta, cresta * 0.8);

    // lo lejano se desvanece, para que la retícula no sature el fondo
    float alfa = (0.30 + cresta * 0.55) * (1.0 - vProfundidad * 0.55);
    gl_FragColor = vec4(color, alfa);
  }
`;

export default function FondoWebGL() {
  const cont = useRef(null);
  const [permitido, setPermitido] = useState(false);

  useEffect(() => {
    if (sinMovimiento()) return;
    if (!hayWebGL()) return;

    // respetar el modo de ahorro de datos y los equipos con poca memoria
    const con = navigator.connection;
    if (con?.saveData) return;
    if (navigator.deviceMemory && navigator.deviceMemory < 2) return;

    setPermitido(true);
  }, []);

  useEffect(() => {
    if (!permitido || !cont.current) return;

    let vivo = true;
    let limpiar = () => {};

    (async () => {
      // importar solo lo usado permite que rollup pode el resto de three
      const {
        Scene, PerspectiveCamera, WebGLRenderer, PlaneGeometry,
        ShaderMaterial, LineSegments, WireframeGeometry, Color, Clock, AdditiveBlending,
      } = await import('three');
      if (!vivo || !cont.current) return;

      const nodo = cont.current;
      const ancho = () => nodo.clientWidth;
      const alto = () => nodo.clientHeight;

      // en pantallas chicas se baja la densidad de la malla y la resolución:
      // el mismo gesto visual con una fracción del costo de dibujado
      const movil = window.innerWidth < 760;
      const calidad = movil
        ? { seg: [26, 18], pixeles: 1, fps: 30 }
        : { seg: [70, 34], pixeles: Math.min(window.devicePixelRatio, 1.75), fps: 60 };

      const escena = new Scene();
      const camara = new PerspectiveCamera(48, ancho() / alto(), 0.1, 100);
      camara.position.set(0, -4.6, 5.8);
      camara.lookAt(0, 0.4, 0);

      const render = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      render.setPixelRatio(calidad.pixeles);
      render.setSize(ancho(), alto());
      render.setClearColor(0x000000, 0);
      nodo.appendChild(render.domElement);

      const plano = new PlaneGeometry(34, 15, calidad.seg[0], calidad.seg[1]);
      const rejilla = new WireframeGeometry(plano);

      const mat = new ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: {
          uTiempo: { value: 0 },
          uBase:   { value: new Color('#9B9B9B') },
          uCresta: { value: new Color('#FF4D8D') },
        },
      });

      const malla = new LineSegments(rejilla, mat);
      malla.rotation.x = -Math.PI / 2.5;
      escena.add(malla);

      const alRedimensionar = () => {
        camara.aspect = ancho() / alto();
        camara.updateProjectionMatrix();
        render.setSize(ancho(), alto());
      };
      window.addEventListener('resize', alRedimensionar, { passive: true });

      let visible = true;
      const obs = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
      obs.observe(nodo);
      const alCambiarPestana = () => { visible = !document.hidden; };
      document.addEventListener('visibilitychange', alCambiarPestana);

      const reloj = new Clock();
      const intervalo = 1000 / calidad.fps;
      let bucle, ultimo = 0;

      const dibujar = (t) => {
        bucle = requestAnimationFrame(dibujar);
        if (!visible) return;
        if (t - ultimo < intervalo) return;
        ultimo = t;
        mat.uniforms.uTiempo.value = reloj.getElapsedTime() * 0.32;
        render.render(escena, camara);
      };
      bucle = requestAnimationFrame(dibujar);

      limpiar = () => {
        cancelAnimationFrame(bucle);
        obs.disconnect();
        window.removeEventListener('resize', alRedimensionar);
        document.removeEventListener('visibilitychange', alCambiarPestana);
        plano.dispose();
        rejilla.dispose();
        mat.dispose();
        render.dispose();
        render.domElement.remove();
      };
    })().catch(() => { /* si three falla, el sitio sigue igual */ });

    return () => { vivo = false; limpiar(); };
  }, [permitido]);

  if (!permitido) return null;
  return <div className="fondo-webgl" ref={cont} aria-hidden="true" />;
}
