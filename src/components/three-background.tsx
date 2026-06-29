"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type NodeMesh = {
  mesh: THREE.Mesh;
  baseX: number;
  baseY: number;
  speed: number;
  drift: number;
};

function getPalette(isDark: boolean) {
  return isDark
    ? {
        clear: 0x06111a,
        grid: 0x2dd4ff,
        lines: 0x61f0c2,
        nodes: [0x5be2ff, 0x62f0c2, 0x7dd3fc],
      }
    : {
        clear: 0xf4faff,
        grid: 0x7dd3fc,
        lines: 0x2dd4bf,
        nodes: [0x0891b2, 0x10b981, 0x60a5fa],
      };
}

export function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const group = new THREE.Group();
    scene.add(group);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    const point = new THREE.PointLight(0xffffff, 1.6, 24);
    point.position.set(3, 5, 8);
    scene.add(ambient, point);

    const planeGeometry = new THREE.PlaneGeometry(18, 18, 28, 28);
    const planeMaterial = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2.4;
    plane.position.set(0, -2.5, -3.5);
    group.add(plane);

    const pointsGeometry = new THREE.BufferGeometry();
    const pointPositions = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i += 1) {
      const idx = i * 3;
      pointPositions[idx] = (Math.random() - 0.5) * 20;
      pointPositions[idx + 1] = (Math.random() - 0.5) * 10;
      pointPositions[idx + 2] = (Math.random() - 0.5) * 14;
    }
    pointsGeometry.setAttribute("position", new THREE.BufferAttribute(pointPositions, 3));
    const pointsMaterial = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.045,
      transparent: true,
      opacity: 0.48,
    });
    const points = new THREE.Points(pointsGeometry, pointsMaterial);
    group.add(points);

    const nodes: NodeMesh[] = [];
    const nodeGeometry = new THREE.IcosahedronGeometry(0.22, 0);
    for (let i = 0; i < 8; i += 1) {
      const material = new THREE.MeshStandardMaterial({
        color: 0x0891b2,
        roughness: 0.28,
        metalness: 0.2,
        emissive: 0x000000,
      });
      const mesh = new THREE.Mesh(nodeGeometry, material);
      const baseX = (Math.random() - 0.5) * 8.5;
      const baseY = (Math.random() - 0.5) * 4.2;
      mesh.position.set(baseX, baseY, -1.2 - Math.random() * 3.5);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      group.add(mesh);
      nodes.push({
        mesh,
        baseX,
        baseY,
        speed: 0.6 + Math.random() * 0.7,
        drift: Math.random() * Math.PI * 2,
      });
    }

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.3,
    });
    const linePoints = nodes.slice(0, 6).map((node) => node.mesh.position);
    const lineGeometry = new THREE.BufferGeometry().setFromPoints(linePoints);
    const line = new THREE.Line(lineGeometry, lineMaterial);
    group.add(line);

    function applyPalette() {
      const palette = getPalette(darkQuery.matches);
      renderer.setClearColor(palette.clear, 0);
      planeMaterial.color.setHex(palette.grid);
      lineMaterial.color.setHex(palette.lines);
      pointsMaterial.color.setHex(palette.nodes[2]);
      nodes.forEach((node, index) => {
        const material = node.mesh.material as THREE.MeshStandardMaterial;
        material.color.setHex(palette.nodes[index % palette.nodes.length]);
        material.emissive.setHex(palette.nodes[index % palette.nodes.length]);
        material.emissiveIntensity = darkQuery.matches ? 0.22 : 0.08;
      });
    }

    function handleResize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.position.set(0, 1.1, width < 768 ? 9.4 : 8.2);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    applyPalette();
    handleResize();

    let frameId = 0;
    const clock = new THREE.Clock();

    function render() {
      const elapsed = clock.getElapsedTime();
      const reduced = motionQuery.matches;

      group.rotation.y = reduced ? 0.18 : Math.sin(elapsed * 0.15) * 0.18;
      group.rotation.x = reduced ? 0.06 : Math.cos(elapsed * 0.12) * 0.06;
      points.rotation.y = reduced ? 0 : elapsed * 0.02;

      nodes.forEach((node, index) => {
        const bob = reduced ? 0 : Math.sin(elapsed * node.speed + node.drift) * 0.22;
        node.mesh.position.y = node.baseY + bob;
        node.mesh.position.x = node.baseX + (reduced ? 0 : Math.cos(elapsed * 0.35 + index) * 0.08);
        node.mesh.rotation.x += reduced ? 0.001 : 0.004;
        node.mesh.rotation.y += reduced ? 0.001 : 0.005;
      });

      lineGeometry.setFromPoints(nodes.slice(0, 6).map((node) => node.mesh.position));
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(render);
    }

    frameId = window.requestAnimationFrame(render);

    const onSchemeChange = () => applyPalette();
    window.addEventListener("resize", handleResize);
    darkQuery.addEventListener("change", onSchemeChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      darkQuery.removeEventListener("change", onSchemeChange);
      renderer.dispose();
      planeGeometry.dispose();
      planeMaterial.dispose();
      pointsGeometry.dispose();
      pointsMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      nodeGeometry.dispose();
      nodes.forEach((node) => (node.mesh.material as THREE.Material).dispose());
    };
  }, []);

  return <canvas ref={canvasRef} className="three-stage absolute inset-0 h-full w-full" />;
}
