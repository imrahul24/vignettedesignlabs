"use client";
import { useEffect, useRef } from "react";

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: any, scene: any, camera: any, particles: any, particles2: any;
    let animId: number;
    let THREE: typeof import("three");
    let t = 0;
    let mouseX = 0, mouseY = 0;
    const N = 2800;
    let positions: Float32Array;
    let speeds: Float32Array;
    let phases: Float32Array;

    const init = async () => {
      THREE = await import("three");

      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0xf5f2ed, 1);

      scene  = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.set(0, 0, 5);

      // Primary particles — dark on light background
      positions = new Float32Array(N * 3);
      speeds    = new Float32Array(N);
      phases    = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 22;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
        speeds[i] = 0.0003 + Math.random() * 0.0006;
        phases[i] = Math.random() * Math.PI * 2;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.016,
        color: 0x6b6560,
        transparent: true,
        opacity: 0.5,
        sizeAttenuation: true,
      });
      particles = new THREE.Points(geo, mat);
      scene.add(particles);

      // Sparse larger accent dots
      const N2 = 100;
      const pos2 = new Float32Array(N2 * 3);
      for (let i = 0; i < N2; i++) {
        pos2[i * 3]     = (Math.random() - 0.5) * 28;
        pos2[i * 3 + 1] = (Math.random() - 0.5) * 28;
        pos2[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      const geo2 = new THREE.BufferGeometry();
      geo2.setAttribute("position", new THREE.BufferAttribute(pos2, 3));
      const mat2 = new THREE.PointsMaterial({
        size: 0.05,
        color: 0xb8b0a5,
        transparent: true,
        opacity: 0.3,
      });
      particles2 = new THREE.Points(geo2, mat2);
      scene.add(particles2);

      const onMove = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("mousemove", onMove);

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize);

      const animate = () => {
        animId = requestAnimationFrame(animate);
        t += 0.007;

        const pos = geo.attributes.position.array as Float32Array;
        for (let i = 0; i < N; i++) {
          pos[i * 3 + 1] += speeds[i];
          pos[i * 3]     += Math.sin(t * 0.8 + phases[i]) * 0.0006;
          if (pos[i * 3 + 1] > 11) pos[i * 3 + 1] = -11;
        }
        geo.attributes.position.needsUpdate = true;

        particles.rotation.y  = mouseX * 0.06 + t * 0.012;
        particles.rotation.x  = mouseY * 0.04;
        particles2.rotation.y = -mouseX * 0.03 + t * 0.007;
        particles2.rotation.x =  mouseY * 0.02;

        renderer.render(scene, camera);
      };
      animate();
    };

    init();
    return () => {
      cancelAnimationFrame(animId);
      renderer?.dispose();
    };
  }, []);

  return (
    <canvas
      id="particle-canvas"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0"
    />
  );
}
