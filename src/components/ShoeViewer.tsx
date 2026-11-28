"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import type { Group, Material, Mesh } from "three";

const URL_ = "/models/shoe/MaterialsVariantsShoe.gltf";
export const VARIANTS = [
  { id: "midnight", label: "Midnight", swatch: "#1f2a3a" },
  { id: "beach", label: "Beach", swatch: "#e8c9a0" },
  { id: "street", label: "Street", swatch: "#c2392f" },
];

type Mapping = { material: number; variants: number[] };
function Shoe({ variant, spin }: { variant: number; spin: boolean }) {
  const gltf = useGLTF(URL_);
  const ref = useRef<Group>(null);
  useEffect(() => {
    const json = gltf.parser.json as { meshes: { primitives: { extensions?: { KHR_materials_variants?: { mappings: Mapping[] } } }[] }[] };
    const prims = json.meshes.flatMap((m) => m.primitives);
    const meshes: Mesh[] = [];
    gltf.scene.traverse((o) => { if ((o as Mesh).isMesh) meshes.push(o as Mesh); });
    meshes.forEach((mesh, i) => {
      const map = prims[i]?.extensions?.KHR_materials_variants?.mappings.find((m) => m.variants.includes(variant));
      if (map) gltf.parser.getDependency("material", map.material).then((mat: Material) => { mesh.material = mat; gltf.parser.assignFinalMaterial(mesh); });
    });
  }, [gltf, variant]);
  useFrame((_, dt) => { if (spin && ref.current) ref.current.rotation.y += dt * 0.25; });
  return <group ref={ref}><primitive object={gltf.scene} /></group>;
}

export default function ShoeViewer({ onVariant }: { onVariant?: (label: string) => void }) {
  const [v, setV] = useState(0);
  const [touched, setTouched] = useState(false);
  const calm = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div className="viewer" onPointerDown={() => setTouched(true)}>
      <Canvas camera={{ position: [0.2, 0.15, 0.74], fov: 30 }} dpr={[1, 2]} gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <Shoe variant={v} spin={!touched && !calm} />
          {/* Studio light built in code, so nothing is fetched from a CDN */}
          <Environment resolution={256}>
            <Lightformer intensity={2.2} position={[0, 4, 2]} scale={[6, 3, 1]} />
            <Lightformer intensity={1.2} position={[-4, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} color="#fff1dc" />
            <Lightformer intensity={0.8} position={[4, 1, -1]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
            <Lightformer intensity={0.5} position={[0, -2, 0]} rotation-x={Math.PI / 2} scale={[6, 6, 1]} color="#efe6d8" />
          </Environment>
          <ambientLight intensity={0.25} />
          <ContactShadows position={[0, 0, 0]} opacity={0.5} scale={0.8} blur={2.2} far={0.3} />
        </Suspense>
        <OrbitControls enablePan={false} minDistance={0.32} maxDistance={0.9} minPolarAngle={0.4} maxPolarAngle={1.5} target={[0, 0.06, 0]} />
      </Canvas>
      <div className="viewer__ui">
        <div className="swatches" role="radiogroup" aria-label="Colour">
          {VARIANTS.map((x, i) => (
            <button key={x.id} className="swatch" role="radio" aria-checked={v === i} aria-label={x.label} style={{ background: x.swatch }}
              onClick={() => { setV(i); onVariant?.(x.label); }} />
          ))}
        </div>
        <span className="viewer__hint">Drag to turn</span>
      </div>
    </div>
  );
}
useGLTF.preload(URL_);
