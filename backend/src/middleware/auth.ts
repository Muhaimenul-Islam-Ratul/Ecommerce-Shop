import { Request, Response, NextFunction } from 'express';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin if credential path/env is set
let firebaseAppInitialized = false;

try {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  if (serviceAccountPath) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccountPath),
    });
    firebaseAppInitialized = true;
    console.log('Firebase Admin SDK initialized successfully');
  } else if (process.env.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID,
    });
    firebaseAppInitialized = true;
    console.log('Firebase Admin SDK initialized via Project ID');
  } else {
    console.log('Firebase Admin SDK not initialized: Missing credentials. Mock auth mode will be active for development.');
  }
} catch (error) {
  console.error('Firebase Admin initialization error:', error);
}

export interface AuthenticatedRequest extends Request {
  user?: {
    firebaseUid: string;
    email: string;
    name: string;
  };
}

export const requireAuth = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split('Bearer ')[1];

  // For testing/mocking in development without Firebase credentials
  if (!firebaseAppInitialized && process.env.NODE_ENV !== 'production') {
    if (token === 'mock-admin-token') {
      req.user = {
        firebaseUid: 'mock-admin-uid-123',
        email: 'admin@clothingbrand.com',
        name: 'Mock Admin',
      };
      return next();
    }
    if (token.startsWith('mock-user-token-')) {
      const email = token.replace('mock-user-token-', '') + '@example.com';
      req.user = {
        firebaseUid: 'firebase-' + token,
        email,
        name: 'Mock User (' + token.replace('mock-user-token-', '') + ')',
      };
      return next();
    }
    return res.status(401).json({ message: 'Unauthorized: Invalid mock token structure. Use mock-user-token-<name> for testing.' });
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = {
      firebaseUid: decodedToken.uid,
      email: decodedToken.email || '',
      name: (decodedToken.name as string) || decodedToken.email?.split('@')[0] || 'User',
    };
    next();
  } catch (error) {
    console.error('Token verification failed:', error);
    return res.status(401).json({ message: 'Unauthorized: Invalid token' });
  }
};
