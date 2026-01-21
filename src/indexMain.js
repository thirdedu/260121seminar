// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔐 firebaseConfig (별도 파일로 관리 가능)
import { firebaseConfig } from "./firebaseConfig.js";

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// DOM
const loginSection = document.getElementById("login-section");
const menuSection = document.getElementById("menu-section");
const loginBtn = document.getElementById("google-login-btn");
const logoutBtn = document.getElementById("logout-btn");
const userInfo = document.getElementById("user-info");

// 로그인
loginBtn.addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    console.error(error);
    alert("로그인에 실패했습니다.");
  }
});

// 로그아웃
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
});

// 로그인 상태 감지
onAuthStateChanged(auth, (user) => {
  if (user) {
    loginSection.classList.add("hidden");
    menuSection.classList.remove("hidden");
    userInfo.textContent = `로그인: ${user.displayName}`;
  } else {
    loginSection.classList.remove("hidden");
    menuSection.classList.add("hidden");
    userInfo.textContent = "";
  }
});