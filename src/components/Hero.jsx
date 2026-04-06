import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text3D, Center } from '@react-three/drei';
import { motion } from 'framer-motion';

function FloatingGeometry() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={3}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[9, 2.5, 128, 32]} />
        <meshStandardMaterial
          color="#00f0ff"
          wireframe={true}
          transparent={true}
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
}

function FloatingCube({ position, color, speed, offset }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(t * speed + offset) * 2;
      meshRef.current.rotation.x = t * 0.5;
      meshRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={color} roughness={0.1} metalness={0.8} />
    </mesh>
  );
}

export default function Hero() {
  return (
    <div className="section" style={{ position: 'relative' }}>
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 35], fov: 60 }}>
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 10]} intensity={1.5} color="#b026ff" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#00f0ff" />

          <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1.5} />
          <FloatingGeometry />

          <FloatingCube position={[-15, 5, 0]} color="#00f0ff" speed={1} offset={0} />
          <FloatingCube position={[15, -5, 0]} color="#b026ff" speed={1.5} offset={2} />
        </Canvas>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="glass-panel"
          style={{
            maxWidth: '850px',
            margin: '0 auto',
            padding: '80px 40px',
            textAlign: 'center',
            background: 'rgba(5, 5, 20, 0.4)'
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h1 className="mb-4 hero-title">
              Kelajagingizni <br />
              <span className="text-gradient">IT bilan Yozing</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mb-5 hero-subtitle"
          >
            Zamonaviy <strong>Web Dasturlash</strong> va <strong>Web Dizayn</strong> kurslari orqali noldan professional darajagacha o'rganing. Mutaxassis bo'lish sari birinchi qadamni biz bilan tashlang! O'quv markazimiz amaliyotga asoslangan darslar bilan kutmoqda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="hero-buttons"
          >
            <button 
              className="btn-primary" 
              style={{ padding: '18px 48px', fontSize: '1.2rem' }}
              onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Kurslarga Yozilish
            </button>
            <button
              className="btn-primary"
              style={{
                background: 'rgba(0, 240, 255, 0.1)',
                border: '1px solid var(--accent-cyan)',
                color: 'var(--accent-cyan)',
                boxShadow: 'none'
              }}
              onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Batafsil Ma'lumot
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
