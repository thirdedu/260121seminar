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
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

import { firebaseConfig } from "./firebaseConfig.js";

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// DOM
const form = document.getElementById("image-form");
const itemIdInput = document.getElementById("item-id");
const gradeSelect = document.getElementById("grade");
const domainSelect = document.getElementById("domain");
const fileInput = document.getElementById("image-file");

// 로그인 사용자
let currentUser = null;

// 로그인 확인
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
  } else {
    alert("로그인이 필요합니다.");
    window.location.href = "index.html";
  }
});

// 업로드 처리
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!currentUser) return;

  const itemId = itemIdInput.value.trim();
  const grade = gradeSelect.value;
  const domain = domainSelect.value;
  const file = fileInput.files[0];

  if (!file) {
    alert("이미지를 선택하세요.");
    return;
  }

  try {
    // Storage 경로
    const storagePath = `images/${currentUser.uid}/${Date.now()}_${file.name}`;
    const imageRef = ref(storage, storagePath);

    // 이미지 업로드
    await uploadBytes(imageRef, file);

    // 이미지 URL 가져오기
    const imageUrl = await getDownloadURL(imageRef);

    // Firestore에 메타데이터 저장
    await addDoc(collection(db, "images"), {
      uid: currentUser.uid,
      itemId: itemId,
      grade: grade,
      domain: domain,
      imageUrl: imageUrl,
      storagePath: storagePath,
      createdAt: serverTimestamp(),
    });

    alert("이미지가 성공적으로 업로드되었습니다.");
    form.reset();
  } catch (error) {
    console.error(error);
    alert("업로드 중 오류가 발생했습니다.");
  }
});