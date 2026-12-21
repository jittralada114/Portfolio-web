import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import { Mesh } from "three";
import { useTheme } from "../../contexts/ThemeContext";

// 1) ตัววัตถุ 3D (คริสตัลสีฟ้า + โครงเส้น Wireframe + วงแหวนรอบนอก)
function FloatingCrystal({ isDark }: { isDark: boolean }) {
  const coreRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);

  // useFrame จะรันทุกเฟรม (60 ครั้ง/วินาที) เพื่อหมุนวัตถุให้นุ่มนวล
  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.rotation.x += delta * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.25;
      ringRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    // Float ทำให้วัตถุลอยขึ้น-ลงนุ่มๆ อัตโนมัติ
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <group>
        {/* แกนกลาง: ทรงเรขาคณิต 20 หน้า (Icosahedron) แบบผิวขยับพริ้วๆ */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.35, 1]} />
          <MeshDistortMaterial
            color={isDark ? "#4184b4" : "#0867aa"}
            roughness={0.2}
            metalness={0.75}
            distort={0.28}
            speed={2}
          />
        </mesh>

        {/* วงแหวนรอบนอก (Torus) หมุนสวนทางกัน */}
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.1, 0.035, 16, 100]} />
          <meshStandardMaterial
            color={isDark ? "#7dd3fc" : "#4184b4"}
            emissive={isDark ? "#4184b4" : "#0867aa"}
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* โครงเส้นบางๆ (Wireframe) เพิ่มฟีลสาย Developer / Tech */}
        <mesh scale={1.55}>
          <icosahedronGeometry args={[1.2, 0]} />
          <meshBasicMaterial
            color={isDark ? "#7dd3fc" : "#14476c"}
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </group>
    </Float>
  );
}

// 2) ตัวฉาก 3D ทั้งหมด (กล้อง + แสง + ระบบลากหมุนด้วยเมาส์)
export default function HeroScene() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 2]}>
        {/* แสงรอบทิศ + แสงส่องเน้น 2 มุม เพื่อให้เห็นเงาสะท้อนโลหะสวยๆ */}
        <ambientLight intensity={isDark ? 0.6 : 1.1} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.8}
          color="#ffffff"
        />
        <pointLight position={[-5, -3, -2]} intensity={1.4} color="#38bdf8" />

        <FloatingCrystal isDark={isDark} />

        {/* ละอองดาวสีฟ้าลอยรอบๆ */}
        <Sparkles
          count={35}
          scale={5.5}
          size={2}
          speed={0.4}
          color={isDark ? "#7dd3fc" : "#0867aa"}
        />

        {/* ให้ผู้ใช้คลิกลากหมุนเล่นได้ แต่ปิด zoom เพื่อไม่ให้แย่งการเลื่อนหน้าเว็บ */}
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* ป้ายเล็กๆ มุมล่างบอกคนดูว่าลากหมุนเล่นได้ */}
      <span className="pointer-events-none absolute right-4 bottom-3 rounded-full border border-border bg-bg/70 px-2.5 py-1 text-[11px] text-muted backdrop-blur">
        Drag to rotate 3D
      </span>
    </div>
  );
}
