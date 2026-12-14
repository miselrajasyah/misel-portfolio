export const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: ''
};

export const adminEmail = 'miselrajasyah@gmail.com';
export const firebaseSdkVersion = '10.14.1';
export const isFirebaseConfigured = () => Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

/* Local profile video. Put your file at assets/video/ and set the path here, e.g. 'assets/video/misel-profile.mp4'.
   Leave empty to play the built-in Canvas motion graphic (no request, no 404, never a black screen).
   If the path is set but the file is missing or cannot be decoded, the player also falls back to the motion graphic. */
export const profileVideo = '';
