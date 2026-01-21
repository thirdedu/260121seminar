import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { firebaseConfig } from "./firebaseConfig.js";

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// DOM
const form = document.getElementById("survey-form");

// 로그인 체크
let currentUser = null;

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
  } else {
    alert("로그인이 필요합니다.");
    window.location.href = "index.html";
  }
});

// 설문 제출
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!currentUser) return;

  const formData = new FormData(form);

  const surveyResult = {
    uid: currentUser.uid,
    q1: Number(formData.get("q1")),
    q2: Number(formData.get("q2")),
    q3: Number(formData.get("q3")),
    q4: Number(formData.get("q4")),
    q5: Number(formData.get("q5")),
    createdAt: serverTimestamp(),
  };

  try {
    await addDoc(collection(db, "surveyResults"), surveyResult);
    alert("설문이 성공적으로 제출되었습니다.");
    form.reset();
  } catch (error) {
    console.error(error);
    alert("설문 제출 중 오류가 발생했습니다.");
  }
});