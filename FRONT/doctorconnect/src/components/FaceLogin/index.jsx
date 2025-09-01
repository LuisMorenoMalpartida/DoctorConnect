// src/components/FaceLogin.jsx
import { useEffect, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { loadFaceModels, averageDescriptorFromVideo } from '../../utils/faceApi';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:4000';

export default function FaceLogin({ onSuccess }) {
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('');
  const [email, setEmail] = useState(''); // necesario porque el backend pide email

  useEffect(() => {
    (async () => {
      setStatus('Cargando modelos...');
      await loadFaceModels('/models');
      setStatus('Modelos listos. Ingresa tu email y permite la cámara.');
      setReady(true);
    })();
  }, []);

  const handleLogin = async () => {
    try {
      if (!email) {
        setStatus('Ingresa tu email (el mismo con el que te registraste).');
        return;
      }

      setStatus('Capturando rostro...');
      const video = webcamRef.current?.video;
      if (!video || video.readyState !== 4) {
        setStatus('La cámara aún no está lista. Espera 1-2 segundos.');
        return;
      }

      const descriptor = await averageDescriptorFromVideo(video, 6, 120);
      if (!descriptor) {
        setStatus('No se detectó una cara. Intenta otra vez.');
        return;
      }

      setStatus('Verificando con el servidor...');
      const res = await fetch(`${API_URL}/api/auth/login-face`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          faceDescriptor: Array.from(descriptor),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus(`Error: ${data.message || 'No se pudo iniciar sesión'}`);
        return;
      }

      // Guardar token igual que en login-password
      localStorage.setItem('token', data.token);
      localStorage.setItem('medico', JSON.stringify(data.medico));
      setStatus('✅ Login facial exitoso');

      if (typeof onSuccess === 'function') onSuccess(data);
      navigate('/', { replace: true })
    } catch (e) {
      console.error(e);
      setStatus('Error inesperado al iniciar sesión por rostro.');
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto', textAlign: 'center' }}>
      <h2>Iniciar sesión con rostro</h2>
      <input
        type="email"
        placeholder="tu-email@ejemplo.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: 8, width: '100%', maxWidth: 420 }}
      />
      <p>{status}</p>

      <div style={{ display: 'inline-block', borderRadius: 12, overflow: 'hidden', marginTop: 8 }}>
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          videoConstraints={{ facingMode: 'user' }}
          style={{ width: 480, height: 360, background: '#000' }}
        />
      </div>

      <div style={{ marginTop: 16 }}>
        <button onClick={handleLogin} disabled={!ready} style={{ padding: '10px 16px' }}>
          Iniciar sesión con mi rostro
        </button>
      </div>

      <small style={{ display: 'block', marginTop: 12 }}>
        Consejo: Usa el mismo encuadre que en el registro.
      </small>
    </div>
  );
}
