// src/middleware/auth.js
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

export function requireAuth(req, res, next) {
  try {
    const hdr = req.headers.authorization || '';
    const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Token requerido' });

    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload; // { sub, role?, email?, iat, exp }
    return next();
  } catch (err) {
    console.error('requireAuth error:', err);
    return res.status(401).json({ message: 'Token inválido' });
  }
}
