import React, { useState, useRef } from 'react';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Podés cambiar este link por cualquier canción .mp3
  const musicSrc = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div style={styles.container}>
      <div style={{
        ...styles.card, 
        boxShadow: isPlaying ? '0 0 25px #00f2ff' : '0 0 10px rgba(0,0,0,0.5)',
        borderColor: isPlaying ? '#00f2ff' : '#333'
      }}>
        <h3 style={styles.title}>Ana Mdq Radio 🎵</h3>
        <p style={styles.subtitle}>{isPlaying ? "Sintonizando Neón..." : "Pausado"}</p>
        
        <audio ref={audioRef} src={musicSrc} />

        <button onClick={togglePlay} style={styles.button}>
          {isPlaying ? '⏸️ PAUSAR' : '▶️ PLAY'}
        </button>

        {/* Pequeño ecualizador visual */}
        {isPlaying && (
          <div style={styles.equalizer}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes bounce {
            0% { height: 5px; }
            100% { height: 25px; }
          }
          .bar {
            width: 4px;
            height: 15px;
            background: #00f2ff;
            margin: 0 3px;
            animation: bounce 0.5s ease-in-out infinite alternate;
          }
          .bar:nth-child(2) { animation-delay: 0.2s; }
          .bar:nth-child(3) { animation-delay: 0.4s; }
        `}
      </style>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '20px',
  },
  card: {
    background: '#111',
    color: '#fff',
    padding: '30px',
    borderRadius: '20px',
    textAlign: 'center',
    width: '260px',
    border: '2px solid #333',
    transition: 'all 0.4s ease',
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '1.4rem',
    color: '#00f2ff',
    textShadow: '0 0 8px #00f2ff',
    fontFamily: 'sans-serif',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: '#888',
    marginBottom: '20px',
  },
  button: {
    padding: '12px 25px',
    backgroundColor: 'transparent',
    color: '#fff',
    border: '2px solid #00f2ff',
    borderRadius: '30px',
    cursor: 'pointer',
    fontWeight: 'bold',
    letterSpacing: '1px',
    transition: '0.3s',
    boxShadow: '0 0 10px rgba(0, 242, 255, 0.2)',
  },
  equalizer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end',
    height: '30px',
    marginTop: '20px',
  }
};

export default MusicPlayer;