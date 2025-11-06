// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDTDXacnjz1tLz3rpA1beS63_T9nX4jExM",
  authDomain: "input-nilai-mahasiswa-aa19f.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-aa19f",
  storageBucket: "input-nilai-mahasiswa-aa19f.appspot.com",
  messagingSenderId: "593143611677",
  appId: "1:593143611677:web:a8c75adb20f7a1509f21f4"
};

// 🔹 Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// 🔹 Ekspor Firestore supaya bisa dipakai di file lain
export const db = getFirestore(app);
