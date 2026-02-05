import React from 'react'
import MusicPlayer from './components/MusicPlayer'

function App() {
  return (
    <div style={styles.main}>
      <h1 style={styles.title} className="neon-title">
        Ana Mdq Dev <span style={styles.studio}>Studio</span> 🌊
      </h1>

      {/* Tu reproductor centrado */}
      <MusicPlayer />

      {/* Efecto de parpadeo neón para el título */}
      <style>
        {`
          @keyframes flicker {
            0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
              text-shadow: 0 0 10px #00f2ff, 0 0 20px #00f2ff;
              opacity: 1;
            }
            20%, 22%, 24%, 55% {
              text-shadow: none;
              opacity: 0.7;
            }
          }
          .neon-title {
            animation: flicker 4s infinite;
          }
        `}
      </style>
    </div>
  )
}

const styles = {
  main: {
    backgroundColor: '#050505',
    height: '100vh',
    width: '100vw',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
    padding: 0,
    fontFamily: '"Segoe UI", Roboto, sans-serif',
    color: '#fff',
    overflow: 'hidden'
  },
  title: {
    fontSize: '2.8rem',
    color: '#00f2ff',
    textShadow: '0 0 15px #00f2ff',
    marginBottom: '40px',
    textAlign: 'center',
    className: 'neon-title' // Esto aplica el efecto flicker
  },
  studio: {
    fontWeight: '300',
    color: '#fff',
    textShadow: '0 0 10px #fff'
  }
}

export default App