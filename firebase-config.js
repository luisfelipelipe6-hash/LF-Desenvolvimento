const firebaseConfig = {
  apiKey: "AIzaSyAQPCIfdzCiDb_86NEhDvSW8N-KXkTnl9U",
  authDomain: "lfdesenvolvimento.firebaseapp.com",
  projectId: "lfdesenvolvimento",
  storageBucket: "lfdesenvolvimento.firebasestorage.app",
  messagingSenderId: "313082929706",
  appId: "1:313082929706:web:b70ea47764b4d996151953",
  measurementId: "G-DQFM1J346"
};

firebase.initializeApp(firebaseConfig);

window.db = firebase.firestore();
window.auth = firebase.auth();

console.log("Firebase conectado!");
