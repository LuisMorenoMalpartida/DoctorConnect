// utils/face.js
//import * as faceapi from '@vladmandic/face-api';
import path from 'path';
import { fileURLToPath } from 'url';

// Necesario para obtener la ruta absoluta de este archivo
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Inicializa los modelos de face-api una sola vez
export const loadFaceModels = async () => {
  const modelPath = path.join(__dirname, '../models');
  await faceapi.nets.ssdMobilenetv1.loadFromDisk(modelPath);
  await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
  await faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath);
};

// Convierte un descriptor en Float32Array (face-api lo requiere)
export const arrayToDescriptor = (arr) => {
  return new Float32Array(arr);
};

export function euclideanDistance(a = [], b = []) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return Infinity;
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const da = Number(a[i]) || 0;
    const db = Number(b[i]) || 0;
    const d = da - db;
    sum += d * d;
  }
  return Math.sqrt(sum);
}

export const FACE_MATCH_THRESHOLD = 0.6; // ajustar en pruebas (0.5..0.7)

// devuelve true si la distancia <= threshold
export function compareDescriptors(a, b, threshold = FACE_MATCH_THRESHOLD) {
  const dist = euclideanDistance(a, b);
  return { match: dist <= threshold, distance: dist };
}
