// Next — Firebase settings.
// These values are not secret: Firebase web config is meant to be public.
// Your data is protected by the Firestore rules (firestore.rules), which only let
// ALLOWED_EMAIL read or write.
window.NEXT_CONFIG = {
  allowedEmail: 'mistergough@gmail.com',
  firebase: {
    apiKey: 'PASTE_API_KEY',
    authDomain: 'PASTE_PROJECT_ID.firebaseapp.com',
    projectId: 'PASTE_PROJECT_ID',
    storageBucket: 'PASTE_PROJECT_ID.appspot.com',
    messagingSenderId: 'PASTE_SENDER_ID',
    appId: 'PASTE_APP_ID'
  }
};
