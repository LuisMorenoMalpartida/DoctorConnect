// src/components/FaceRegister.jsx
import { useEffect, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { loadFaceModels, averageDescriptorFromVideo } from '../../utils/faceApi';

// Ajusta tu base URL del backend:
const API_URL = 'http://localhost:4000';

export default function FaceRegister() {
  const webcamRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    (async () => {
      setStatus('Cargando modelos...');
      await loadFaceModels('/models');
      setStatus('Modelos listos. Permite el acceso a la cámara.');
      setReady(true);
    })();
  }, []);

  const handleRegister = async () => {
    try {
      setStatus('Capturando rostro...');
      const video = webcamRef.current?.video;
      if (!video || video.readyState !== 4) {
        setStatus('La cámara aún no está lista. Espera 1-2 segundos.');
        return;
      }

      const descriptor = await averageDescriptorFromVideo(video, 6, 120);
      if (!descriptor) {
        setStatus('No se detectó una cara. Intenta acercarte, buena iluminación, 1 rostro.');
        return;
      }

      const token = localStorage.getItem('token'); // ya lo guardas en login-password
      if (!token) {
        setStatus('No estás autenticado. Inicia sesión con contraseña primero.');
        return;
      }

      setStatus('Enviando tu descriptor al servidor...');
      const res = await fetch(`${API_URL}/api/auth/register-face`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ faceDescriptor: Array.from(descriptor) }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setStatus(`Error: ${err.message || 'No se pudo registrar el rostro'}`);
        return;
      }

      setStatus('✅ Rostro registrado exitosamente.');
    } catch (e) {
      console.error(e);
      setStatus('Error inesperado al registrar rostro.');
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto', textAlign: 'center' }}>
      <h2>Registrar reconocimiento facial</h2>
      <p>{status}</p>
      <div style={{ display: 'inline-block', borderRadius: 12, overflow: 'hidden' }}>
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          videoConstraints={{ facingMode: 'user' }}
          style={{ width: 480, height: 360, background: '#000' }}
        />
      </div>
      <div style={{ marginTop: 16 }}>
        <button onClick={handleRegister} disabled={!ready} style={{ padding: '10px 16px' }}>
          Capturar y registrar
        </button>
      </div>
      <small style={{ display: 'block', marginTop: 12 }}>
        Consejo: Iluminación frontal, sin otras personas en el encuadre.
      </small>
    </div>
  );
}
