import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { firebaseConfig } from "./firebaseConfig.js";

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// DOM
const gallery = document.getElementById("image-gallery");
const chartCanvas = document.getElementById("surveyChart");

// 로그인 확인
onAuthStateChanged(auth, (user) => {
  if (!user) {
    alert("로그인이 필요합니다.");
    window.location.href = "index.html";
  } else {
    loadSurveyResults();
    loadImages();
  }
});

// --------------------
// 설문 결과 처리
// --------------------
async function loadSurveyResults() {
  const snapshot = await getDocs(collection(db, "surveyResults"));

  const sums = [0, 0, 0, 0, 0];
  let count = 0;

  snapshot.forEach((doc) => {
    const d = doc.data();
    sums[0] += d.q1;
    sums[1] += d.q2;
    sums[2] += d.q3;
    sums[3] += d.q4;
    sums[4] += d.q5;
    count++;
  });

  if (count === 0) return;

  const averages = sums.map((s) => (s / count).toFixed(2));

  drawChart(averages);
}

function drawChart(data) {
  new Chart(chartCanvas, {
    type: "bar",
    data: {
      labels: [
        "흥미",
        "자신감",
        "가치 인식",
        "수업 참여",
        "학습 가치",
      ],
      datasets: [
        {
          label: "문항별 평균 점수",
          data: data,
          backgroundColor: "#4f46e5",
        },
      ],
    },
    options: {
      scales: {
        y: {
          min: 0,
          max: 5,
        },
      },
    },
  });
}

// --------------------
// 이미지 갤러리
// --------------------
async function loadImages() {
  const snapshot = await getDocs(collection(db, "images"));

  snapshot.forEach((doc) => {
    const img = doc.data();

    const card = document.createElement("div");
    card.className = "image-card";

    card.innerHTML = `
      <img src="${img.imageUrl}" />
      <p><strong>문항:</strong> ${img.itemId}</p>
      <p><strong>학년:</strong> 고${img.grade}</p>
      <p><strong>영역:</strong> ${img.domain}</p>
    `;

    gallery.appendChild(card);
  });
}