import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function NeuralCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 32;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Neural nodes
    const nodeCount = 95;
    const spread = 34;
    const nodePositions: THREE.Vector3[] = [];
    const nodeVelocities: THREE.Vector3[] = [];

    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(nodeCount * 3);
    const particleColors = new Float32Array(nodeCount * 3);

    const cyan = new THREE.Color('#22d3ee');
    const violet = new THREE.Color('#8b5cf6');

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * spread * 1.4;
      const y = (Math.random() - 0.5) * spread;
      const z = (Math.random() - 0.5) * 20;

      nodePositions.push(new THREE.Vector3(x, y, z));
      nodeVelocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.012
        )
      );

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      const mixColor = i % 3 === 0 ? violet : cyan;
      particleColors[i * 3] = mixColor.r;
      particleColors[i * 3 + 1] = mixColor.g;
      particleColors[i * 3 + 2] = mixColor.b;
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    particleGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(particleColors, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.34,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    // Distant ambient starfield
    const starCount = 260;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 90;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 70;
      starPos[i * 3 + 2] = -15 - Math.random() * 45;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.14,
      color: '#64748b',
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Dynamic synapse lines
    const maxSegments = nodeCount * nodeCount;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3)
    );
    lineGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(lineColors, 3)
    );

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    group.add(lines);

    // Mouse parallax
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let animationFrameId = 0;
    const maxDistance = 7.4;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Update node positions
      const posAttr = particleGeometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;

      for (let i = 0; i < nodeCount; i++) {
        const p = nodePositions[i];
        const v = nodeVelocities[i];
        p.add(v);

        if (p.x > spread * 0.7 || p.x < -spread * 0.7) v.x *= -1;
        if (p.y > spread * 0.5 || p.y < -spread * 0.5) v.y *= -1;
        if (p.z > 10 || p.z < -10) v.z *= -1;

        posAttr.setXYZ(i, p.x, p.y, p.z);
      }
      posAttr.needsUpdate = true;

      // Update synapse connections
      let vertexIndex = 0;
      let colorIndex = 0;
      const linePosAttr = lineGeometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const lineColorAttr = lineGeometry.getAttribute(
        'color'
      ) as THREE.BufferAttribute;

      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          const dist = nodePositions[i].distanceTo(nodePositions[j]);
          if (dist < maxDistance) {
            const alpha = 1 - dist / maxDistance;
            linePositions[vertexIndex++] = nodePositions[i].x;
            linePositions[vertexIndex++] = nodePositions[i].y;
            linePositions[vertexIndex++] = nodePositions[i].z;

            linePositions[vertexIndex++] = nodePositions[j].x;
            linePositions[vertexIndex++] = nodePositions[j].y;
            linePositions[vertexIndex++] = nodePositions[j].z;

            const c = (i + j) % 4 === 0 ? violet : cyan;
            lineColors[colorIndex++] = c.r * alpha;
            lineColors[colorIndex++] = c.g * alpha;
            lineColors[colorIndex++] = c.b * alpha;

            lineColors[colorIndex++] = c.r * alpha;
            lineColors[colorIndex++] = c.g * alpha;
            lineColors[colorIndex++] = c.b * alpha;
          }
        }
      }

      lineGeometry.setDrawRange(0, vertexIndex / 3);
      linePosAttr.needsUpdate = true;
      lineColorAttr.needsUpdate = true;

      // Smooth camera parallax & gentle rotation
      group.rotation.y += 0.0009;
      group.rotation.x += (targetMouseY * 0.12 - group.rotation.x) * 0.03;
      group.rotation.y += (targetMouseX * 0.15 - (group.rotation.y % (Math.PI * 2))) * 0.015;
      stars.rotation.y -= 0.0002;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      particleGeometry.dispose();
      particleMaterial.dispose();
      starGeo.dispose();
      starMat.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="no-print fixed inset-0 -z-10 pointer-events-none opacity-85"
    />
  );
}
