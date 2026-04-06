import React from 'react';
import { motion } from 'framer-motion';
import { Code, PenTool, Monitor, Smartphone, Database, Palette } from 'lucide-react';

const CourseCard = ({ title, description, icon: Icon, features, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className="glass-panel course-card"
    style={{ padding: '40px', flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column' }}
  >
    <div style={{
      background: 'rgba(0, 240, 255, 0.1)',
      width: '60px',
      height: '60px',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '24px',
      border: '1px solid var(--accent-cyan)'
    }}>
      <Icon size={32} color="var(--accent-cyan)" />
    </div>

    <h3 className="mb-2 card-title">{title}</h3>
    <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>{description}</p>

    <ul style={{ listStyle: 'none', margin: '0 0 32px 0', padding: 0, flex: 1 }}>
      {features.map((feature, idx) => (
        <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '12px', color: '#fff' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-purple)', marginRight: '12px' }} />
          {feature}
        </li>
      ))}
    </ul>

    <button className="btn-primary" style={{ width: '100%' }}>Batafsil</button>
  </motion.div>
);

export default function Courses() {
  return (
    <div id="courses" className="section" style={{ background: '#03030a', position: 'relative' }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(138, 43, 226, 0.05) 0%, transparent 60%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 section-title"
          >
            Bizning <span className="text-gradient">Kurslarimiz</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
            style={{ maxWidth: '600px', margin: '0 auto' }}
          >
            Zamonaviy texnologiyalarni amaliyot orqali o'rganing va portfoliongizni yarating.
          </motion.p>
        </div>

        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <CourseCard
            title="Web Dasturlash"
            description="Noldan boshlab professional Full-Stack dasturchi bo'ling. Haqiqiy loyihalar ustida ishlashni o'rganing."
            icon={Code}
            features={[
              "HTML5, CSS3, JavaScript (ES6+)",
              "React.js va zamonaviy kutubxonalar",
              "Node.js, Express, ma'lumotlar bazalari",
              "10+ ta real portfolio loyihalari"
            ]}
            delay={0.1}
          />
          <CourseCard
            title="Web Dizayn (UX/UI)"
            description="Foydalanuvchilar qulayligi va mahsulot estetikasini mukammal tarzda yaratishni o'zlashtiring."
            icon={PenTool}
            features={[
              "Figma-da mukammal ishlash sirlari",
              "UX tadqiqotlar va prototiplash",
              "Ranglar nazariyasi, tipografika",
              "Dizayn tizimlari va animatsiyalar"
            ]}
            delay={0.3}
          />
        </div>

        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '64px' }}>
          {[{ icon: Monitor, text: "Zamonaviy jihozlar" }, { icon: Smartphone, text: "Mobil moslashuv" }, { icon: Database, text: "Real ma'lumot bazalari" }, { icon: Palette, text: "Kreativ yondashuv" }].map((item, id) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * id }}
              className="glass-panel"
              style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 24px', flex: '1', minWidth: '220px' }}
            >
              <item.icon size={24} color="var(--accent-purple)" />
              <span style={{ fontWeight: '500' }}>{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
