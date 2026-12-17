/* Conexão ao vivo (Firebase).
   Cole aqui o objeto firebaseConfig do seu projeto (Firebase > Configurações do projeto > Seus apps > Web).
   Essas chaves são públicas por natureza: quem protege os dados são as regras do Firestore e o código da sala,
   que vai só no link (depois do #) e nas regras, nunca neste arquivo.
   Enquanto ficar null, a página funciona, mas votos e comentários ficam só no navegador de quem abre. */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBOqOrYYtCvO22hAloH05W60yUghoMhzxg",
  authDomain: "mundinhoalan-salas.firebaseapp.com",
  projectId: "mundinhoalan-salas",
  storageBucket: "mundinhoalan-salas.firebasestorage.app",
  messagingSenderId: "300153512890",
  appId: "1:300153512890:web:6988eeeaea6bccb8f67383"
};
