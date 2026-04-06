import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Loader2, X, CheckCircle, XCircle } from 'lucide-react';

export default function CTA() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone) {
      setMessage('❌ Iltimos barcha maydonlarni (Ism va Telefon) to\'ldiring');
      return;
    }

    const cleanPhone = phone.replace(/[\s-()]/g, '');
    const phoneRegex = /^\+998\d{9}$/;

    if (!phoneRegex.test(cleanPhone)) {
      setMessage("❌ Noto'g'ri raqam! Iltimos, +998 bilan boshlanuvchi O'zbekiston raqamini kiriting (masalan: +998 90 123 45 67)");
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const BOT_TOKEN = import.meta.env.VITE_TG_BOT_TOKEN;
      const CHAT_ID = import.meta.env.VITE_TG_CHAT_ID;

      if (!BOT_TOKEN || !CHAT_ID) {
        setMessage('❌ Bot token yoki chat ID ulanmagan! Dastur sozlamalarini tekshiring (.env).');
        setIsLoading(false);
        return;
      }

      // --- IP & LOCATION ---
      let userLocation = "Aniqlanmadi";
      try {
        const locRes = await fetch('https://ipwho.is/');
        const locData = await locRes.json();
        if (locData && locData.success) {
          userLocation = `${locData.city || 'Noma\'lum shahar'}, ${locData.region || ''}, ${locData.country} (IP: ${locData.ip})`;
        } else {
          const locRes2 = await fetch('https://ipapi.co/json/');
          const locData2 = await locRes2.json();
          if (locData2 && locData2.city) {
            userLocation = `${locData2.city}, ${locData2.country_name} (IP: ${locData2.ip})`;
          }
        }
      } catch (err) {
        console.warn("Location fetch tuzilmadi", err);
      }

      // --- ADVANCED DEVICE DETECTION ---
      const ua = navigator.userAgent;

      let os = "Noma'lum OS";
      if (ua.indexOf("Win") !== -1) os = "Windows";
      else if (ua.indexOf("Mac") !== -1) os = "MacOS";
      else if (ua.indexOf("Linux") !== -1) os = "Linux";
      else if (ua.indexOf("Android") !== -1) os = "Android";
      else if (ua.indexOf("like Mac") !== -1) os = "iOS";

      let browser = "Noma'lum brauzer";
      if (ua.indexOf("Chrome") !== -1) browser = "Chrome";
      else if (ua.indexOf("Safari") !== -1) browser = "Safari";
      else if (ua.indexOf("Firefox") !== -1) browser = "Firefox";
      else if (ua.indexOf("Opera") !== -1 || ua.indexOf("OPR") !== -1) browser = "Opera";
      else if (ua.indexOf("Edge") !== -1) browser = "Edge";

      let model = "Batafsil noma'lum";
      if (/Android(.*?);\s(.*?)\sBuild/i.test(ua)) {
        model = ua.match(/Android(.*?);\s(.*?)\sBuild/i)[2];
      } else if (/iPhone|iPad|iPod/.test(ua)) {
        model = ua.match(/iPhone|iPad|iPod/)[0];
      }

      const connection = navigator.connection ? navigator.connection.effectiveType : "Noma'lum";
      const resolution = `${window.screen.width}x${window.screen.height}`;
      const time = new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' });

      // Combine device metadata
      const deviceData = `🖥 OS: ${os}\n🌍 Brauzer: ${browser}\n📱 Model: ${model}\n📶 Tarmoq: ${connection}\n📏 Ekran: ${resolution}`;

      const text = `🎉 Yangi O'quvchi ro'yxatdan o'tdi!\n\n👤 Ism: ${name}\n📞 Tel: ${phone}\n⏰ Vaqti: ${time}\n📍 Manzili:\n${userLocation}\n\n💻 Qurilma malumotlari:\n${deviceData}\n\n🔍 User Agent:\n${ua}`;

      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
        }),
      });

      if (response.ok) {
        setMessage("✅ So'rovingiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz!");
        setName("");
        setPhone("");
      } else {
        setMessage("❌ Xatolik yuz berdi. Iltimos tekshirib qayta urining.");
      }
    } catch (error) {
      setMessage("❌ Xatolik: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div id="register" className="section" style={{ position: 'relative', minHeight: '80vh' }}>
        {/* Background elements */}
        <div style={{ position: 'absolute', top: 0, right: '10%', width: '300px', height: '300px', background: 'var(--accent-cyan)', filter: 'blur(150px)', opacity: 0.15, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: '10%', width: '400px', height: '400px', background: 'var(--accent-purple)', filter: 'blur(200px)', opacity: 0.15, pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="glass-panel"
            style={{
              padding: '80px 20px',
              textAlign: 'center',
              borderRadius: '32px',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <motion.h2
              initial={{ scale: 0.95 }}
              whileInView={{ scale: 1 }}
              className="mb-4 cta-title"
            >
              Hoziroq O'z <span className="text-gradient-purple">O'rningizni</span> Band Qiling
            </motion.h2>

            <p className="mb-5 cta-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Yangi guruhlarimiz shakllanmoqda. Joylar soni cheklangan, maqsadlaringiz sari harakatni hozirdan boshlang!
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', maxWidth: '600px', margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', width: '100%' }}>
                <input
                  type="text"
                  placeholder="Ism va sharif"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    padding: '18px 24px',
                    borderRadius: '12px',
                    border: '1px solid var(--glass-border)',
                    background: 'rgba(0,0,0,0.3)',
                    color: '#fff',
                    fontSize: '1.1rem',
                    flex: '1',
                    minWidth: '250px',
                    outline: 'none'
                  }}
                />
                <input
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    padding: '18px 24px',
                    borderRadius: '12px',
                    border: '1px solid var(--glass-border)',
                    background: 'rgba(0,0,0,0.3)',
                    color: '#fff',
                    fontSize: '1.1rem',
                    flex: '1',
                    minWidth: '250px',
                    outline: 'none'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={isLoading}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '18px 36px', width: '100%', maxWidth: '300px', marginTop: '16px', opacity: isLoading ? 0.7 : 1 }}
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <>Qo'shilish <ArrowRight size={20} /></>}
              </button>
            </form>

            <div style={{ marginTop: '40px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)' }}>
              📍 Manzil: Chust sh., Chustiy ko'cha 35-uy, 1-son texnikum hududi | 📞 +998 (93) 305-35-08
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
              background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(10px)',
              zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center',
              padding: '20px'
            }}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="glass-panel"
              style={{ padding: '40px', maxWidth: '400px', width: '100%', textAlign: 'center', position: 'relative', background: 'var(--bg-color)' }}
            >
              <button
                onClick={() => setMessage('')}
                type="button"
                style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}
              >
                <X size={24} />
              </button>

              {message.includes('❌') ? (
                <XCircle size={64} color="#ff3366" style={{ margin: '0 auto 24px' }} />
              ) : (
                <CheckCircle size={64} color="#00ff99" style={{ margin: '0 auto 24px' }} />
              )}

              <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
                {message.includes('❌') ? 'Xatolik' : 'Muvaffaqiyatli!'}
              </h3>

              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                {message.replace('❌ ', '').replace('✅ ', '')}
              </p>

              <button
                type="button"
                className="btn-primary"
                onClick={() => setMessage('')}
                style={{ width: '100%', marginTop: '32px', padding: '14px' }}
              >
                Tushunarli
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
