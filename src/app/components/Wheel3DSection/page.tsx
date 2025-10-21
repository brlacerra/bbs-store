"use client";

import React, { Suspense, useMemo, useRef, useLayoutEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF, ContactShadows, Html } from "@react-three/drei";
import * as THREE from "three";


function Spokes({ count = 20, radius = 0.65, inner = 0.12, color = "#cfcfcf" }) {
  const spokeGeo = useMemo(() => new THREE.BoxGeometry(0.05, radius - inner, 0.035), [radius, inner]);
  const spokeMat = useMemo(() => new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness: 0.25 }), [color]);
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          geometry={spokeGeo}
          material={spokeMat}
          position={[0, (radius + inner) / 2, 0]}
          rotation={[0, 0, (i * (2 * Math.PI)) / count]}
          castShadow
          receiveShadow
        />
      ))}
    </group>
  );
}

function GLBWheel() {
  const { scene } = useGLTF("/models/bbs_lm.glb", true);
  return <primitive object={scene} />;
}

function FitCameraToObject({ groupRef, padding = 1.2 }:{ groupRef: React.RefObject<THREE.Group>, padding?: number }) {
  const { camera, controls, size } = useThree() as any;
  useLayoutEffect(() => {
    if (!groupRef.current) return;
    const box = new THREE.Box3().setFromObject(groupRef.current);
    const sizeV = new THREE.Vector3();
    box.getSize(sizeV);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const maxSize = Math.max(sizeV.x, sizeV.y, sizeV.z);
    const fov = (camera.fov * Math.PI) / 180; 
    const dist = (maxSize * padding) / (2 * Math.tan(fov / 2));

    const dir = new THREE.Vector3(1, 0.5, 1).normalize();
    const newPos = center.clone().add(dir.multiplyScalar(dist));

    camera.position.copy(newPos);
    camera.near = Math.max(0.01, dist / 50);
    camera.far = dist * 50;
    camera.updateProjectionMatrix();

    if (controls) {
      controls.target.copy(center);
      controls.update();
    }
  }, [camera, controls, groupRef, size, padding]);
  return null;
}

export default function Wheel3DSection() {
  const contentRef = useRef<THREE.Group>(null);

  return (
    <section className="w-full py-12 bg-transparent">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:items-center">
          <div className="space-y-2 order-2 lg:order-1">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black">NOSSOS PRODUTOS VISTOS DE PERTO</h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base">
              Arraste para girar e use o scroll para aproximar. Ajustamos a câmera para enquadrar a roda inteira ao carregar.
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <div className="aspect-square">
              <Canvas
                frameloop="demand" // mais leve
                shadows
                camera={{ position: [2.5, 1.2, 2.8], fov: 40 }}
                gl={{ antialias: true, alpha: true }}
              >
                <Suspense fallback={<Html center className="text-xs text-neutral-500">Carregando modelo…</Html>}>
                  <Environment preset="city" />

                  <group ref={contentRef} position={[0, -0.2, 0]}>
                    <GLBOrFallback />
                  </group>

                  <FitCameraToObject groupRef={contentRef} padding={1.25} />

                  <ContactShadows position={[0, -0.4, 0]} opacity={0.25} blur={2.4} scale={6} far={2.5} />
                  <OrbitControls
                    makeDefault
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.06}
                    minDistance={1.2}
                    maxDistance={10}
                    minPolarAngle={0.2}
                    maxPolarAngle={1.45}
                  />
                </Suspense>
              </Canvas>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GLBOrFallback() {
    useGLTF.preload("/models/bbs_lm.glb");
    return <GLBWheel />;
}

useGLTF.preload("/models/bbs_lm.glb");
