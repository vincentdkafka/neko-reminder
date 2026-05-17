import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import catGif from './assets/cat.gif'

const options = [
  { label: 'Every 1 mins', value: 1 },
  { label: 'Every 30 mins', value: 30 },
  { label: 'Every 45 mins', value: 45 },
  { label: 'Every 1 hour', value: 60 },
  { label: 'Every 1.5 hours', value: 90 },
  { label: 'Every 2 hours', value: 120 },
  { label: 'Every 3 hours', value: 180 },
]

const reminders = [
  { id: 'water', emoji: '💧', label: 'Drink Water', default: 30 },
  { id: 'food', emoji: '🍽️', label: 'Eat Food', default: 120 },
  { id: 'break', emoji: '😴', label: 'Take a Break', default: 60 },
  { id: 'stretch', emoji: '🧘', label: 'Stretch', default: 90 },
]

function Settings({ onStart }) {
  const [intervals, setIntervals] = useState(
    Object.fromEntries(reminders.map(r => [r.id, r.default]))
  )

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #fff0f8, #f5e6ff)',
    }}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        style={{
          width: '440px',
          borderRadius: '24px',
          border: '2px solid #ffb6c1',
          overflow: 'hidden',
          boxShadow: '0 16px 48px rgba(255,182,193,0.3)',
          position: 'relative',
        }}
      >
        {/* X Close button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.electronAPI.quitApp()}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            zIndex: 10,
            background: 'rgba(255,255,255,0.25)',
            border: '1.5px solid rgba(255,255,255,0.5)',
            borderRadius: '50%',
            width: '30px',
            height: '30px',
            cursor: 'pointer',
            fontSize: '14px',
            color: 'white',
            fontWeight: '800',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ✕
        </motion.button>

        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #ffb6c1, #c77dff)',
          padding: '28px 32px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
        }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.3)',
            border: '2px solid rgba(255,255,255,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <motion.img
              src={catGif}
              alt="cat"
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              style={{ width: '54px', height: '54px', objectFit: 'contain' }}
            />
          </div>
          <div>
            <div style={{ fontSize: '22px', fontWeight: '800', color: 'white', marginBottom: '4px' }}>
              Neko Remind 🐱
            </div>
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)' }}>
              Let me take care of you~ ✨
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{
          background: 'linear-gradient(145deg, #fff0f8, #f5e6ff)',
          padding: '24px 28px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}>
          {reminders.map(r => (
            <div key={r.id} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'white',
              borderRadius: '16px',
              padding: '14px 18px',
              border: '1.5px solid #ffb6c1',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '22px' }}>{r.emoji}</span>
                <span style={{ fontSize: '14px', fontWeight: '700', color: '#9d4edd' }}>{r.label}</span>
              </div>
              <select
                value={intervals[r.id]}
                onChange={e => setIntervals(prev => ({ ...prev, [r.id]: Number(e.target.value) }))}
                style={{
                  background: '#fff0f8',
                  border: '1.5px solid #ffb6c1',
                  borderRadius: '10px',
                  padding: '7px 12px',
                  fontSize: '13px',
                  color: '#c77dff',
                  fontWeight: '700',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {options.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          ))}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onStart(intervals)}
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #ffb6c1, #c77dff)',
              border: 'none',
              borderRadius: '50px',
              padding: '15px 0',
              color: 'white',
              fontSize: '16px',
              fontWeight: '800',
              cursor: 'pointer',
              letterSpacing: '0.5px',
              marginTop: '6px',
            }}
          >
            Start 🐾
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default Settings