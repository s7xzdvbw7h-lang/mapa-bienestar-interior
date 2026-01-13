import React, { useState, useEffect } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const AREAS = [
  {
    id: 'sueno',
    name: 'Sueño Reparador',
    icon: '🌙',
    description: 'Calidad, duración y rutinas de descanso nocturno',
    tips: {
      low: 'Tu sueño necesita atención urgente. Comienza con una rutina de 30 min sin pantallas antes de dormir.',
      medium: 'Vas bien, pero podrías mejorar. Intenta mantener horarios consistentes incluso los fines de semana.',
      high: '¡Excelente! Tu sueño está nutriendo tu longevidad. Mantén esas rutinas.'
    }
  },
  {
    id: 'alimentacion',
    name: 'Alimentación Consciente',
    icon: '🥗',
    description: 'Nutrición basada en plantas, fibra y alimentos reales',
    tips: {
      low: 'Tu alimentación puede estar afectando tu energía y salud celular. Comienza agregando más vegetales de hoja verde.',
      medium: 'Estás en camino. Intenta que el 50% de tu plato sean vegetales en cada comida.',
      high: '¡Nutriéndote como campeona! Tu cuerpo te lo agradece a nivel celular.'
    }
  },
  {
    id: 'actividad',
    name: 'Movimiento Diario',
    icon: '🏃‍♀️',
    description: 'Ejercicio, fuerza, flexibilidad y movimiento constante',
    tips: {
      low: 'El sedentarismo acelera el envejecimiento. Comienza con caminatas de 10 minutos después de cada comida.',
      medium: 'Buen progreso. Considera agregar entrenamiento de fuerza 2 veces por semana.',
      high: '¡Tu cuerpo está en movimiento! Esto es clave para tu longevidad.'
    }
  },
  {
    id: 'estres',
    name: 'Gestión del Estrés',
    icon: '🧘‍♀️',
    description: 'Regulación emocional, sistema nervioso y calma interior',
    tips: {
      low: 'El estrés crónico inflama tu cuerpo. Practica 3 respiraciones profundas antes de cada comida como micro-reset.',
      medium: 'Vas manejándolo. Intenta agregar 5 minutos de meditación o journaling al despertar.',
      high: '¡Tu sistema nervioso está regulado! Esto potencia todas las demás áreas.'
    }
  },
  {
    id: 'naturaleza',
    name: 'Conexión con la Naturaleza',
    icon: '🌿',
    description: 'Tiempo al aire libre, luz natural y entorno saludable',
    tips: {
      low: 'La naturaleza es medicina gratuita. Intenta 20 minutos diarios de luz solar matutina.',
      medium: 'Bien encaminada. Considera agregar plantas a tu espacio o paseos descalza sobre tierra.',
      high: '¡La naturaleza es tu aliada! Esto regula tus ritmos circadianos naturalmente.'
    }
  },
  {
    id: 'conexiones',
    name: 'Vínculos y Propósito',
    icon: '💫',
    description: 'Relaciones significativas, sentido de vida e Ikigai',
    tips: {
      low: 'Las conexiones sociales son el predictor #1 de longevidad. Agenda una llamada semanal con alguien que te nutra.',
      medium: 'Tienes base. Reflexiona: ¿qué te hace saltar de la cama cada mañana?',
      high: '¡Tienes raíces profundas! El propósito y las conexiones son tu superpoder de longevidad.'
    }
  },
  {
    id: 'suplementacion',
    name: 'Suplementación Inteligente',
    icon: '💊',
    description: 'Apoyo nutricional personalizado según tus necesidades',
    tips: {
      low: 'Considera evaluar tus niveles de vitamina D, magnesio y omega-3 con un profesional.',
      medium: 'Vas en camino. Asegúrate de que tus suplementos sean de calidad y adecuados para ti.',
      high: '¡Suplementación estratégica! Esto optimiza lo que la alimentación moderna no siempre cubre.'
    }
  },
  {
    id: 'electromagnetico',
    name: 'Higiene Electromagnética',
    icon: '📱',
    description: 'Desconexión digital, reducción de EMF y detox tecnológico',
    tips: {
      low: 'La sobreexposición digital afecta tu sueño y estrés. Implementa modo avión 1 hora antes de dormir.',
      medium: 'Consciente del tema. Considera zonas libres de tecnología en tu hogar.',
      high: '¡Equilibrio digital logrado! Tu cerebro y sistema nervioso lo agradecen.'
    }
  }
];

export default function QuizBienestar() {
  const [currentStep, setCurrentStep] = useState('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({});
  const [tempScore, setTempScore] = useState(5);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);

  const handleStart = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep('questions');
      setIsAnimating(false);
    }, 500);
  };

  const handleScoreChange = (value) => {
    setTempScore(value);
  };

  const handleNext = () => {
    setIsAnimating(true);
    const newScores = { ...scores, [AREAS[currentQuestion].id]: tempScore };
    setScores(newScores);
    
    setTimeout(() => {
      if (currentQuestion < AREAS.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setTempScore(5);
      } else {
        setShowEmailForm(true);
      }
      setIsAnimating(false);
    }, 400);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep('results');
      setShowEmailForm(false);
      setIsAnimating(false);
    }, 500);
  };

  const handleSkipEmail = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep('results');
      setShowEmailForm(false);
      setIsAnimating(false);
    }, 500);
  };

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  const avgScore = (totalScore / AREAS.length).toFixed(1);
  const lowestArea = AREAS.reduce((min, area) => 
    (scores[area.id] || 0) < (scores[min.id] || 0) ? area : min
  , AREAS[0]);
  const highestArea = AREAS.reduce((max, area) => 
    (scores[area.id] || 0) > (scores[max.id] || 0) ? area : max
  , AREAS[0]);

  const chartData = AREAS.map(area => ({
    area: area.name.split(' ')[0],
    fullName: area.name,
    score: scores[area.id] || 0,
    fullMark: 10
  }));

  const getTipLevel = (score) => {
    if (score <= 4) return 'low';
    if (score <= 7) return 'medium';
    return 'high';
  };

  const getScoreColor = (score) => {
    if (score <= 4) return '#e67e5a';
    if (score <= 7) return '#d4a574';
    return '#7fb069';
  };

  const getScoreLabel = (score) => {
    if (score <= 3) return 'Necesita atención';
    if (score <= 5) return 'En desarrollo';
    if (score <= 7) return 'Buen camino';
    if (score <= 9) return 'Muy bien';
    return 'Excelente';
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      <div style={styles.backgroundGlow}></div>
      
      {currentStep === 'intro' && (
        <div style={{
          ...styles.card,
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? 'translateY(20px)' : 'translateY(0)',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
          <div style={styles.logoContainer}>
            <div style={styles.logoCircle}>
              <span style={styles.logoIcon}>✨</span>
            </div>
          </div>
          
          <h1 style={styles.title}>Mapa de Bienestar Interior</h1>
          <p style={styles.subtitle}>by Dani Navarro</p>
          
          <div style={styles.divider}></div>
          
          <p style={styles.description}>
            Otorga un puntaje del 1 al 10 a cada área de tu vida, según cómo estás hoy. 
            Descubre qué áreas necesitan más atención en tu camino de transformación interior.
          </p>
          
          <div style={styles.statsRow}>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>8</span>
              <span style={styles.statLabel}>Áreas</span>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>5</span>
              <span style={styles.statLabel}>Minutos</span>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>100%</span>
              <span style={styles.statLabel}>Gratis</span>
            </div>
          </div>
          
          <button style={styles.startButton} onClick={handleStart}>
            <span>Comenzar Evaluación</span>
            <span style={styles.buttonArrow}>→</span>
          </button>
          
          <p style={styles.scienceNote}>
            Basado en investigación del World Longevity Summit 2025 y Stanford Lifestyle Medicine
          </p>
        </div>
      )}

      {currentStep === 'questions' && !showEmailForm && (
        <div style={{
          ...styles.card,
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? 'translateX(50px)' : 'translateX(0)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
          <div style={styles.progressContainer}>
            <div style={styles.progressBar}>
              <div style={{
                ...styles.progressFill,
                width: `${((currentQuestion + 1) / AREAS.length) * 100}%`
              }}></div>
            </div>
            <span style={styles.progressText}>{currentQuestion + 1} de {AREAS.length}</span>
          </div>
          
          <div style={styles.questionHeader}>
            <span style={styles.questionIcon}>{AREAS[currentQuestion].icon}</span>
            <h2 style={styles.questionTitle}>{AREAS[currentQuestion].name}</h2>
          </div>
          
          <p style={styles.questionDescription}>
            {AREAS[currentQuestion].description}
          </p>
          
          <div style={styles.sliderContainer}>
            <div style={styles.sliderLabels}>
              <span style={styles.sliderLabelLeft}>Necesito mejorar</span>
              <span style={styles.sliderLabelRight}>Excelente</span>
            </div>
            
            <div style={styles.sliderWrapper}>
              <input
                type="range"
                min="1"
                max="10"
                value={tempScore}
                onChange={(e) => handleScoreChange(parseInt(e.target.value))}
                style={styles.slider}
              />
              <div style={styles.sliderTrack}>
                <div style={{
                  ...styles.sliderFill,
                  width: `${(tempScore - 1) / 9 * 100}%`,
                  background: `linear-gradient(90deg, #e67e5a 0%, #d4a574 50%, #7fb069 100%)`
                }}></div>
              </div>
            </div>
            
            <div style={styles.sliderNumbers}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <span 
                  key={num} 
                  style={{
                    ...styles.sliderNumber,
                    color: num === tempScore ? getScoreColor(tempScore) : '#a8a29e',
                    fontWeight: num === tempScore ? '700' : '400',
                    transform: num === tempScore ? 'scale(1.3)' : 'scale(1)'
                  }}
                >
                  {num}
                </span>
              ))}
            </div>
          </div>
          
          <div style={styles.scoreDisplay}>
            <span style={{
              ...styles.scoreNumber,
              color: getScoreColor(tempScore)
            }}>{tempScore}</span>
            <span style={styles.scoreLabel}>{getScoreLabel(tempScore)}</span>
          </div>
          
          <button style={styles.nextButton} onClick={handleNext}>
            <span>{currentQuestion < AREAS.length - 1 ? 'Siguiente' : 'Ver Resultados'}</span>
            <span style={styles.buttonArrow}>→</span>
          </button>
        </div>
      )}

      {showEmailForm && (
        <div style={{
          ...styles.card,
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? 'scale(0.95)' : 'scale(1)',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
          <div style={styles.emailIconContainer}>
            <span style={styles.emailIcon}>📧</span>
          </div>
          
          <h2 style={styles.emailTitle}>¡Ya casi tienes tus resultados!</h2>
          <p style={styles.emailSubtitle}>
            Recibe tu análisis personalizado y tips exclusivos de bienestar directamente en tu correo.
          </p>
          
          <form onSubmit={handleEmailSubmit} style={styles.emailForm}>
            <input
              type="text"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.emailInput}
            />
            <input
              type="email"
              placeholder="Tu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.emailInput}
              required
            />
            <button type="submit" style={styles.emailButton}>
              <span>Ver mis resultados</span>
              <span style={styles.buttonArrow}>→</span>
            </button>
          </form>
          
          <button style={styles.skipButton} onClick={handleSkipEmail}>
            Continuar sin email
          </button>
        </div>
      )}

      {currentStep === 'results' && (
        <div style={{
          ...styles.resultsCard,
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? 'translateY(30px)' : 'translateY(0)',
          transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
          <div style={styles.resultsHeader}>
            <h2 style={styles.resultsTitle}>Tu Mapa de Bienestar Interior</h2>
            <p style={styles.resultsSubtitle}>
              {name ? `${name}, aquí` : 'Aquí'} está tu evaluación personalizada
            </p>
          </div>
          
          <div style={styles.scoreCircle}>
            <span style={styles.bigScore}>{avgScore}</span>
            <span style={styles.scoreOutOf}>/10</span>
          </div>
          
          <div style={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={chartData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                <PolarGrid stroke="#d4d4d4" strokeWidth={0.5} />
                <PolarAngleAxis 
                  dataKey="area" 
                  tick={{ fill: '#78716c', fontSize: 11, fontWeight: 500 }}
                  tickLine={false}
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 10]} 
                  tick={{ fill: '#a8a29e', fontSize: 10 }}
                  axisLine={false}
                  tickCount={6}
                />
                <Radar
                  name="Tu puntaje"
                  dataKey="score"
                  stroke="#7fb069"
                  fill="#7fb069"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          
          <div style={styles.highlightsContainer}>
            <div style={styles.highlightCard}>
              <span style={styles.highlightEmoji}>💪</span>
              <div style={styles.highlightContent}>
                <span style={styles.highlightLabel}>Tu fortaleza</span>
                <span style={styles.highlightValue}>{highestArea.name}</span>
                <span style={styles.highlightScore} style={{ color: '#7fb069' }}>
                  {scores[highestArea.id]}/10
                </span>
              </div>
            </div>
            
            <div style={styles.highlightCard}>
              <span style={styles.highlightEmoji}>🎯</span>
              <div style={styles.highlightContent}>
                <span style={styles.highlightLabel}>Tu oportunidad</span>
                <span style={styles.highlightValue}>{lowestArea.name}</span>
                <span style={styles.highlightScore} style={{ color: '#e67e5a' }}>
                  {scores[lowestArea.id]}/10
                </span>
              </div>
            </div>
          </div>
          
          <div style={styles.tipsContainer}>
            <h3 style={styles.tipsTitle}>Tu siguiente paso</h3>
            <div style={styles.tipCard}>
              <span style={styles.tipIcon}>{lowestArea.icon}</span>
              <div style={styles.tipContent}>
                <span style={styles.tipArea}>{lowestArea.name}</span>
                <p style={styles.tipText}>
                  {lowestArea.tips[getTipLevel(scores[lowestArea.id])]}
                </p>
              </div>
            </div>
          </div>
          
          <div style={styles.allAreasContainer}>
            <h3 style={styles.allAreasTitle}>Resumen por área</h3>
            {AREAS.map(area => (
              <div key={area.id} style={styles.areaRow}>
                <span style={styles.areaIcon}>{area.icon}</span>
                <span style={styles.areaName}>{area.name}</span>
                <div style={styles.areaBarContainer}>
                  <div style={{
                    ...styles.areaBar,
                    width: `${scores[area.id] * 10}%`,
                    backgroundColor: getScoreColor(scores[area.id])
                  }}></div>
                </div>
                <span style={{
                  ...styles.areaScore,
                  color: getScoreColor(scores[area.id])
                }}>{scores[area.id]}</span>
              </div>
            ))}
          </div>
          
          <div style={styles.ctaContainer}>
            <p style={styles.ctaText}>
              ¿Lista para transformar estas áreas de tu vida?
            </p>
            <a 
              href="https://instagram.com/daninavarrocoach" 
              target="_blank" 
              rel="noopener noreferrer"
              style={styles.ctaButton}
            >
              <span>Sígueme en Instagram</span>
              <span style={styles.buttonArrow}>→</span>
            </a>
            <p style={styles.ctaSubtext}>@daninavarrocoach</p>
          </div>
          
          <div style={styles.footer}>
            <p style={styles.footerText}>
              "Todo lo que necesitas ya está dentro de ti"
            </p>
            <p style={styles.footerCredit}>— Dani Navarro</p>
          </div>
        </div>
      )}
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap');
        
        * {
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
          padding: 0;
          min-height: 100vh;
          background: linear-gradient(135deg, #faf9f7 0%, #f5f3f0 50%, #ede9e3 100%);
        }
        
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 8px;
          background: transparent;
          cursor: pointer;
          position: relative;
          z-index: 2;
        }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, #7fb069 0%, #5a8a4a 100%);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(127, 176, 105, 0.4);
          border: 3px solid #fff;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 6px 20px rgba(127, 176, 105, 0.5);
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, #7fb069 0%, #5a8a4a 100%);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(127, 176, 105, 0.4);
          border: 3px solid #fff;
        }
        
        input[type="text"]:focus,
        input[type="email"]:focus {
          outline: none;
          border-color: #7fb069;
          box-shadow: 0 0 0 3px rgba(127, 176, 105, 0.15);
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    fontFamily: "'Outfit', sans-serif",
    position: 'relative',
    overflow: 'hidden'
  },
  backgroundPattern: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `radial-gradient(circle at 20% 50%, rgba(127, 176, 105, 0.08) 0%, transparent 50%),
                      radial-gradient(circle at 80% 20%, rgba(212, 165, 116, 0.08) 0%, transparent 40%),
                      radial-gradient(circle at 40% 80%, rgba(230, 126, 90, 0.05) 0%, transparent 40%)`,
    pointerEvents: 'none',
    zIndex: 0
  },
  backgroundGlow: {
    position: 'fixed',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    background: 'radial-gradient(ellipse at center, rgba(127, 176, 105, 0.03) 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: 0
  },
  card: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '32px',
    padding: '48px 40px',
    maxWidth: '480px',
    width: '100%',
    boxShadow: '0 25px 80px rgba(0, 0, 0, 0.06), 0 10px 30px rgba(0, 0, 0, 0.04)',
    position: 'relative',
    zIndex: 1,
    border: '1px solid rgba(255, 255, 255, 0.8)'
  },
  resultsCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '32px',
    padding: '40px 32px',
    maxWidth: '560px',
    width: '100%',
    boxShadow: '0 25px 80px rgba(0, 0, 0, 0.06), 0 10px 30px rgba(0, 0, 0, 0.04)',
    position: 'relative',
    zIndex: 1,
    border: '1px solid rgba(255, 255, 255, 0.8)'
  },
  logoContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '24px'
  },
  logoCircle: {
    width: '80px',
    height: '80px',
    background: 'linear-gradient(135deg, #7fb069 0%, #5a8a4a 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 12px 40px rgba(127, 176, 105, 0.3)'
  },
  logoIcon: {
    fontSize: '36px'
  },
  title: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '42px',
    fontWeight: '600',
    color: '#3d3d3d',
    textAlign: 'center',
    margin: '0 0 8px 0',
    letterSpacing: '-0.5px'
  },
  subtitle: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '14px',
    fontWeight: '400',
    color: '#a8a29e',
    textAlign: 'center',
    margin: '0',
    letterSpacing: '2px',
    textTransform: 'uppercase'
  },
  divider: {
    width: '60px',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #d4a574, transparent)',
    margin: '28px auto'
  },
  description: {
    fontSize: '16px',
    lineHeight: '1.7',
    color: '#78716c',
    textAlign: 'center',
    margin: '0 0 32px 0'
  },
  statsRow: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '24px',
    marginBottom: '36px'
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px'
  },
  statNumber: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '28px',
    fontWeight: '600',
    color: '#3d3d3d'
  },
  statLabel: {
    fontSize: '12px',
    fontWeight: '500',
    color: '#a8a29e',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  statDivider: {
    width: '1px',
    height: '40px',
    background: '#e7e5e4'
  },
  startButton: {
    width: '100%',
    padding: '18px 32px',
    background: 'linear-gradient(135deg, #7fb069 0%, #5a8a4a 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '16px',
    fontSize: '17px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif",
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    boxShadow: '0 8px 30px rgba(127, 176, 105, 0.35)',
    transition: 'all 0.3s ease'
  },
  buttonArrow: {
    fontSize: '20px',
    transition: 'transform 0.3s ease'
  },
  scienceNote: {
    fontSize: '11px',
    color: '#a8a29e',
    textAlign: 'center',
    marginTop: '24px',
    fontStyle: 'italic'
  },
  progressContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '32px'
  },
  progressBar: {
    flex: 1,
    height: '6px',
    background: '#f5f3f0',
    borderRadius: '3px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #7fb069, #5a8a4a)',
    borderRadius: '3px',
    transition: 'width 0.4s ease'
  },
  progressText: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#a8a29e',
    whiteSpace: 'nowrap'
  },
  questionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '12px'
  },
  questionIcon: {
    fontSize: '40px'
  },
  questionTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '28px',
    fontWeight: '600',
    color: '#3d3d3d',
    margin: 0
  },
  questionDescription: {
    fontSize: '15px',
    color: '#78716c',
    marginBottom: '40px',
    lineHeight: '1.6'
  },
  sliderContainer: {
    marginBottom: '24px'
  },
  sliderLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '16px'
  },
  sliderLabelLeft: {
    fontSize: '12px',
    color: '#e67e5a',
    fontWeight: '500'
  },
  sliderLabelRight: {
    fontSize: '12px',
    color: '#7fb069',
    fontWeight: '500'
  },
  sliderWrapper: {
    position: 'relative',
    height: '28px',
    display: 'flex',
    alignItems: 'center'
  },
  slider: {
    position: 'absolute',
    width: '100%',
    margin: 0
  },
  sliderTrack: {
    position: 'absolute',
    width: '100%',
    height: '8px',
    background: '#f5f3f0',
    borderRadius: '4px',
    overflow: 'hidden',
    pointerEvents: 'none'
  },
  sliderFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 0.15s ease'
  },
  sliderNumbers: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '16px',
    padding: '0 4px'
  },
  sliderNumber: {
    fontSize: '14px',
    transition: 'all 0.2s ease'
  },
  scoreDisplay: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '32px'
  },
  scoreNumber: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '64px',
    fontWeight: '600',
    lineHeight: 1,
    transition: 'color 0.3s ease'
  },
  scoreLabel: {
    fontSize: '14px',
    color: '#78716c',
    fontWeight: '500',
    marginTop: '4px'
  },
  nextButton: {
    width: '100%',
    padding: '16px 32px',
    background: 'linear-gradient(135deg, #7fb069 0%, #5a8a4a 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '14px',
    fontSize: '16px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif",
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 6px 24px rgba(127, 176, 105, 0.3)',
    transition: 'all 0.3s ease'
  },
  emailIconContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px'
  },
  emailIcon: {
    fontSize: '56px'
  },
  emailTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '28px',
    fontWeight: '600',
    color: '#3d3d3d',
    textAlign: 'center',
    margin: '0 0 12px 0'
  },
  emailSubtitle: {
    fontSize: '15px',
    color: '#78716c',
    textAlign: 'center',
    marginBottom: '28px',
    lineHeight: '1.6'
  },
  emailForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  emailInput: {
    width: '100%',
    padding: '16px 20px',
    border: '2px solid #e7e5e4',
    borderRadius: '12px',
    fontSize: '15px',
    fontFamily: "'Outfit', sans-serif",
    color: '#3d3d3d',
    background: '#faf9f7',
    transition: 'all 0.3s ease'
  },
  emailButton: {
    width: '100%',
    padding: '16px 32px',
    background: 'linear-gradient(135deg, #7fb069 0%, #5a8a4a 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '14px',
    fontSize: '16px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif",
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 6px 24px rgba(127, 176, 105, 0.3)',
    marginTop: '8px'
  },
  skipButton: {
    width: '100%',
    padding: '14px',
    background: 'transparent',
    color: '#a8a29e',
    border: 'none',
    fontSize: '14px',
    fontFamily: "'Outfit', sans-serif",
    cursor: 'pointer',
    marginTop: '8px',
    textDecoration: 'underline'
  },
  resultsHeader: {
    textAlign: 'center',
    marginBottom: '16px'
  },
  resultsTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '32px',
    fontWeight: '600',
    color: '#3d3d3d',
    margin: '0 0 8px 0'
  },
  resultsSubtitle: {
    fontSize: '15px',
    color: '#78716c',
    margin: 0
  },
  scoreCircle: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: '8px'
  },
  bigScore: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '72px',
    fontWeight: '600',
    color: '#7fb069'
  },
  scoreOutOf: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '24px',
    fontWeight: '400',
    color: '#a8a29e'
  },
  chartContainer: {
    margin: '0 -16px 24px'
  },
  highlightsContainer: {
    display: 'flex',
    gap: '16px',
    marginBottom: '32px'
  },
  highlightCard: {
    flex: 1,
    background: '#faf9f7',
    borderRadius: '16px',
    padding: '20px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px'
  },
  highlightEmoji: {
    fontSize: '28px'
  },
  highlightContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  highlightLabel: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#a8a29e',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  highlightValue: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#3d3d3d'
  },
  highlightScore: {
    fontSize: '20px',
    fontWeight: '700'
  },
  tipsContainer: {
    background: 'linear-gradient(135deg, rgba(127, 176, 105, 0.08) 0%, rgba(127, 176, 105, 0.04) 100%)',
    borderRadius: '20px',
    padding: '24px',
    marginBottom: '32px'
  },
  tipsTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '20px',
    fontWeight: '600',
    color: '#3d3d3d',
    margin: '0 0 16px 0'
  },
  tipCard: {
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start'
  },
  tipIcon: {
    fontSize: '32px'
  },
  tipContent: {
    flex: 1
  },
  tipArea: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#5a8a4a',
    display: 'block',
    marginBottom: '8px'
  },
  tipText: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#3d3d3d',
    margin: 0
  },
  allAreasContainer: {
    marginBottom: '32px'
  },
  allAreasTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '20px',
    fontWeight: '600',
    color: '#3d3d3d',
    margin: '0 0 20px 0'
  },
  areaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '14px'
  },
  areaIcon: {
    fontSize: '20px',
    width: '28px',
    textAlign: 'center'
  },
  areaName: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#3d3d3d',
    width: '140px'
  },
  areaBarContainer: {
    flex: 1,
    height: '8px',
    background: '#f5f3f0',
    borderRadius: '4px',
    overflow: 'hidden'
  },
  areaBar: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 0.6s ease'
  },
  areaScore: {
    fontSize: '16px',
    fontWeight: '700',
    width: '28px',
    textAlign: 'right'
  },
  ctaContainer: {
    background: 'linear-gradient(135deg, #3d3d3d 0%, #2d2d2d 100%)',
    borderRadius: '20px',
    padding: '32px 24px',
    textAlign: 'center',
    marginBottom: '24px'
  },
  ctaText: {
    fontSize: '16px',
    color: '#fff',
    margin: '0 0 20px 0',
    opacity: 0.9
  },
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 28px',
    background: 'linear-gradient(135deg, #7fb069 0%, #5a8a4a 100%)',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif",
    boxShadow: '0 6px 20px rgba(127, 176, 105, 0.4)'
  },
  ctaSubtext: {
    fontSize: '13px',
    color: '#a8a29e',
    marginTop: '12px',
    marginBottom: 0
  },
  footer: {
    textAlign: 'center'
  },
  footerText: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '18px',
    fontStyle: 'italic',
    color: '#78716c',
    margin: '0 0 4px 0'
  },
  footerCredit: {
    fontSize: '12px',
    color: '#a8a29e',
    margin: 0
  }
};
