"use client";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";

const letters = ["أ", "ن", "ب", "ل", "ا", "ج"];

const directions = [
  { x: -200, y: 0 },
  { x: 0, y: -150 },
  { x: 200, y: 0 },
  { x: 0, y: 150 },
  { x: -250, y: -100 },
  { x: 250, y: 100 },
];

export default function IntroSplash({ onFinish }) {
  const controls = useAnimation();
  const [showFinalWord, setShowFinalWord] = useState(false);
  const [gradientOpacity, setGradientOpacity] = useState(0);
  const [loading, setLoading] = useState(true); // حالة عرض اللودر

  useEffect(() => {
    async function runAnimation() {
      // 1- بداية اللودر + تفريق الحروف
      setLoading(true);
      await controls.start({
        x: (i) => directions[i % directions.length].x,
        y: (i) => directions[i % directions.length].y,
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, ease: "easeOut" },
      });

      // 2- زيادة تدريجية لشفافية التدرج (سريع)
      for (let i = 0; i <= 20; i++) {
        setGradientOpacity(i / 20);
        await new Promise((r) => setTimeout(r, 40));
      }

      await new Promise((r) => setTimeout(r, 700));

      // 3- نوقف اللودر قبل التجميع
      setLoading(false);

      // 4- تجميع الحروف بسرعة
      await controls.start({
        x: 0,
        y: 0,
        opacity: 1,
        scale: 1.1,
        transition: { duration: 0.4, ease: "easeInOut" },
      });

      await new Promise((r) => setTimeout(r, 200));

      // 5- عرض الكلمة النهائية
      setShowFinalWord(true);

      await new Promise((r) => setTimeout(r, 1000));

      onFinish && onFinish();
    }
    runAnimation();
  }, [controls, onFinish]);

  const letterVariants = {
    initial: { x: 0, y: 0, opacity: 0, scale: 0.5 },
  };

  return (
    <>
      <style>{`
        @keyframes warmGlow {
          0%, 100% {
            text-shadow:
              0 0 5px #ffb347,
              0 0 10px #ff9e2c,
              0 0 15px #ff7e5f;
          }
          50% {
            text-shadow:
              0 0 10px #ffb347,
              0 0 20px #ff7e5f,
              0 0 25px #ff9e2c;
          }
        }
      `}</style>

      {/* الخلفية السوداء الأساسية */}
      <div
        style={{
          backgroundColor: "#000000",
          position: "fixed",
          inset: 0,
          zIndex: -2,
        }}
      />

      {/* طبقة التدرج الدافئ مع شفافية متحركة */}
      <div
        style={{
          background:
            "linear-gradient(180deg, #FFD27F 0%, #FFB347 50%, #FF7E5F 100%)",
          position: "fixed",
          inset: 0,
          opacity: gradientOpacity,
          transition: "opacity 0.2s linear",
          zIndex: -1,
        }}
      />

      <motion.div
        className="fixed inset-0 flex items-center justify-center flex-col"
        style={{ direction: "rtl" }}
      >
        {/* اللودر يظهر فقط في بداية التفريق */}
        {loading && (
          <motion.div
            className="loader mb-6"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            style={{
              border: "5px solid #f3f3f3",
              borderTop: "5px solid #FFA500",
              borderRadius: "50%",
              width: "60px",
              height: "60px",
            }}
            aria-label="loading"
          />
        )}

        {!showFinalWord ? (
          <div
            className="flex"
            style={{
              fontSize: "6rem",
              fontWeight: "900",
              color: "#fff",
              fontFamily: "'Cairo', sans-serif",
              userSelect: "none",
              animation: "warmGlow 3s ease-in-out infinite",
            }}
          >
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="initial"
                animate={controls}
                style={{ display: "inline-block", margin: "0 2px" }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        ) : (
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.2 }}
            transition={{ duration: 0.8 }}
            style={{
              fontSize: "6rem",
              fontWeight: "900",
              color: "#fff",
              fontFamily: "'Cairo', sans-serif",
              userSelect: "none",
              animation: "warmGlow 3s ease-in-out infinite",
              textShadow: `
                0 0 10px #ffb347,
                0 0 20px #ff9e2c,
                0 0 30px #ff7e5f,
                0 0 40px #ffb347,
                0 0 50px #ff7e5f,
                0 0 60px #ff9e2c
              `,
            }}
          >
            أنبلاج
          </motion.h1>
        )}
      </motion.div>
    </>
  );
}
