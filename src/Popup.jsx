import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import catGif from './assets/cat.gif'

const reminderConfig = {
  water: { badge: '💧 Water Time', color: '#a0c4ff', light: '#e8f4ff' },
  food: { badge: '🍽️ Food Time', color: '#ffadad', light: '#fff0f0' },
  break: { badge: '😴 Break Time', color: '#caffbf', light: '#f0fff0' },
  stretch: { badge: '🧘 Stretch Time', color: '#e0aaff', light: '#f9f0ff' },
}

function Popup({ reminder }) {
  const [showMenu, setShowMenu] = useState(false)
  const config = reminderConfig[reminder.id] || reminderConfig.water

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(0,0,0,0.15)',
      backdropFilter: 'blur(6px)',
    }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'row',
          width: '480px',
          borderRadius: '24px',
          overflow: 'visible',
          boxShadow: '0 12px 48px rgba(255,182,193,0.35)',
          border: '2px solid #ffb6c1',
        }}
      >
        {/* X button with dropdown */}
        <div style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 20 }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowMenu(prev => !prev)}
            style={{
              background: 'rgba(255,182,193,0.4)',
              border: '1.5px solid #ffb6c1',
              borderRadius: '50%',
              width: '30px',
              height: '30px',
              cursor: 'pointer',
              fontSize: '13px',
              color: '#ff8fab',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </motion.button>

          {/* Dropdown menu */}
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -5 }}
                style={{
                  position: 'absolute',
                  top: '36px',
                  right: '0',
                  background: 'white',
                  borderRadius: '16px',
                  border: '1.5px solid #ffb6c1',
                  boxShadow: '0 8px 24px rgba(255,182,193,0.3)',
                  overflow: 'hidden',
                  minWidth: '170px',
                }}
              >
                <button
                  onClick={() => window.electronAPI.dismissReminder()}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#c77dff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                  onMouseEnter={e => e.target.style.background = '#fff0f8'}
                  onMouseLeave={e => e.target.style.background = 'none'}
                >
                  😴 Snooze for now
                </button>
                <div style={{ height: '1px', background: '#ffb6c1', opacity: 0.4 }} />
                <button
                  onClick={() => window.electronAPI.quitApp()}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#ff8fab',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                  onMouseEnter={e => e.target.style.background = '#fff0f8'}
                  onMouseLeave={e => e.target.style.background = 'none'}
                >
                  ⏹ Stop & Quit
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Left cat panel */}
        <div style={{
          width: '170px',
          flexShrink: 0,
          background: 'linear-gradient(160deg, #ffb6c1, #e0aaff)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 16px',
          gap: '14px',
          borderRadius: '22px 0 0 22px',
        }}>
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.4)',
            border: '2px solid rgba(255,255,255,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <motion.img
              src={catGif}
              alt="cat"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              style={{ width: '80px', height: '80px', objectFit: 'contain' }}
            />
          </div>

          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            style={{
              background: 'white',
              borderRadius: '20px',
              padding: '6px 14px',
              fontSize: '12px',
              fontWeight: '800',
              color: '#ff8fab',
              border: '1.5px solid #ffb6c1',
            }}
          >
            ✨ Meow~ ✨
          </motion.div>

          <div style={{ fontSize: '16px', opacity: 0.5, letterSpacing: '4px' }}>
            🐾🐾
          </div>
        </div>

        {/* Right content panel */}
        <div style={{
          flex: 1,
          background: 'linear-gradient(145deg, #fff0f8, #f5e6ff)',
          padding: '32px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '16px',
          borderRadius: '0 22px 22px 0',
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: config.light,
            border: `1.5px solid ${config.color}`,
            borderRadius: '20px',
            padding: '5px 14px',
            width: 'fit-content',
            fontSize: '12px',
            fontWeight: '800',
            color: config.color,
            filter: 'brightness(0.7)',
          }}>
            {config.badge}
          </div>

          <div style={{
            fontSize: '28px',
            fontWeight: '900',
            color: '#c77dff',
            lineHeight: '1.1',
          }}>
            {reminder.title}
          </div>

          <div style={{
            fontSize: '15px',
            color: '#aaa',
            lineHeight: '1.6',
          }}>
            {reminder.message}
          </div>

          <div style={{
            height: '1px',
            background: '#ffb6c1',
            opacity: 0.4,
            borderRadius: '2px',
          }} />

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => window.electronAPI.dismissReminder()}
            style={{
              background: 'linear-gradient(135deg, #ffb6c1, #c77dff)',
              border: 'none',
              borderRadius: '50px',
              padding: '13px 0',
              color: 'white',
              fontSize: '15px',
              fontWeight: '800',
              cursor: 'pointer',
              width: '100%',
              letterSpacing: '0.5px',
            }}
          >
            Okay~ ✓
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default Popup