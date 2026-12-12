import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ScrollingGridShaderProps {
  className?: string;
}

export function ScrollingGridShader({ className = '' }: ScrollingGridShaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationId = 0;

    const vertexShader = `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;
      uniform vec2 resolution;
      uniform float time;

      #define FC gl_FragCoord.xy
      #define R resolution
      #define T time
      #define MN min(R.x, R.y)

      void main(void) {
        vec2 uv = (FC - 0.5 * R) / MN;
        uv.x += T * 0.08;

        float s = 11.0;
        float e = 1.1e-3;

        float gridPattern = e / abs(sin(uv.x * s) * cos(uv.y * s));
        gridPattern = clamp(gridPattern, 0.0, 1.4);

        vec3 baseNavy = vec3(0.015, 0.075, 0.19);
        vec3 cyanBlue = vec3(0.11, 0.45, 0.92);
        vec3 goldGlow = vec3(0.95, 0.78, 0.15);

        float wave = 0.5 + 0.5 * sin(uv.x * 2.2 - T * 0.6 + uv.y * 1.6);
        vec3 lineColor = mix(cyanBlue, goldGlow, wave * 0.35);

        vec3 col = baseNavy + lineColor * gridPattern * 0.55;
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();
    camera.position.z = 1;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.appendChild(renderer.domElement);
    } catch {
      return;
    }

    const geometry = new THREE.PlaneGeometry(2, 2);
    const uniforms = {
      time: { value: 1.0 },
      resolution: { value: new THREE.Vector2(container.clientWidth || 1200, container.clientHeight || 600) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const onWindowResize = () => {
      if (!container || !renderer) return;
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      renderer.setSize(width, height);
      uniforms.resolution.value.set(renderer.domElement.width, renderer.domElement.height);
    };

    onWindowResize();
    window.addEventListener('resize', onWindowResize);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      uniforms.time.value += 0.03;
      renderer?.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onWindowResize);
      geometry.dispose();
      material.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
