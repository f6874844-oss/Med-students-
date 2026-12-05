const subjects = [
  { name: "تشريح", icon: "◉", color: "#e5f3f1", detail: "18 درسًا • 82% مكتمل" },
  { name: "فسيولوجيا", icon: "♥", color: "#edf2fb", detail: "24 درسًا • 74% مكتمل" },
  { name: "علم الأمراض", icon: "◇", color: "#fbede7", detail: "16 درسًا • 61% مكتمل" },
  { name: "صيدلة", icon: "✚", color: "#f5eddf", detail: "20 درسًا • 48% مكتمل" }
];

const cards = [
  { category: "فسيولوجيا", question: "ما الاسم العلمي للتوازن الطبيعي لضبط المتغيرات الداخلية؟", answer: "الاستتباب (Homeostasis)." },
  { category: "تشريح", question: "ما أكبر عظمة في جسم الإنسان؟", answer: "عظمة الفخذ (عظم الفخذ)." },
  { category: "علم الأمراض", question: "ما المصطلح الذي يعني ارتفاع مستوى الكرياتينين في الدم؟", answer: "ارتفاع الكرياتينين قد يدل على ضعف وظائف الكلى، ويطلب تفسيره بالتقييم السريري." },
  { category: "صيدلة", question: "ما وحدة قياس الجرعة في حساب الجرعة بالطول والوزن؟", answer: "غالبًا تُقاس الجرعة بالملليجرام لكل كيلوجرام (ملجم/كجم)." }
];

const subjectGrid = document.querySelector("#subjectGrid");
subjectGrid.innerHTML = subjects.map((subject) => `
  <article class="subject-card">
    <div class="subject-card-header" style="background:${subject.color};color:var(--teal)">${subject.icon}</div>
    <div class="subject-card-body">
      <h3>${subject.name}</h3>
      <p>${subject.detail}</p>
      <button class="primary-button" style="width:100%">متابعة الدراسة</button>
    </div>
  </article>
`).join("");

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active-view"));
    document.querySelector(`#${button.dataset.view}View`).classList.add("active-view");
    document.querySelector(".sidebar").classList.remove("open");
  });
});

document.querySelector("#menuButton").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

document.querySelector("#searchInput").addEventListener("input", (event) => {
  const query = event.target.value.trim();
  if (!query) return;
  const cardsFound = subjects.find((subject) => subject.name.includes(query));
  if (cardsFound) {
    document.querySelector('[data-view="subjects"]').click();
  }
});

let cardIndex = 0;
function renderCard() {
  const card = cards[cardIndex];
  document.querySelector("#cardCategory").textContent = card.category;
  document.querySelector("#cardQuestion").textContent = card.question;
  document.querySelector("#cardAnswer").textContent = card.answer;
  document.querySelector("#cardAnswer").hidden = true;
  document.querySelector("#revealButton").textContent = "إظهار الإجابة";
}

document.querySelector("#revealButton").addEventListener("click", (event) => {
  const answer = document.querySelector("#cardAnswer");
  answer.hidden = !answer.hidden;
  event.target.textContent = answer.hidden ? "إظهار الإجابة" : "إخفاء الإجابة";
});

document.querySelector("#nextButton").addEventListener("click", () => {
  cardIndex = (cardIndex + 1) % cards.length;
  renderCard();
});

document.querySelector("#goodButton").addEventListener("click", () => {
  const completed = document.querySelector("#completedCards");
  completed.textContent = String(Number(completed.textContent) + 1);
  cardIndex = (cardIndex + 1) % cards.length;
  renderCard();
});

document.querySelector("#hardButton").addEventListener("click", () => {
  cardIndex = (cardIndex + 1) % cards.length;
  renderCard();
});

document.querySelector("#calculateBmi").addEventListener("click", () => {
  const weight = Number(document.querySelector("#weight").value);
  const height = Number(document.querySelector("#height").value) / 100;
  const result = document.querySelector("#bmiResult");
  if (!weight || !height) {
    result.textContent = "يرجى إدخال الوزن والطول";
    return;
  }
  const bmi = weight / (height * height);
  let category = "سمنة";
  if (bmi < 18.5) category = "نقص وزن";
  else if (bmi < 25) category = "وزن طبيعي";
  else if (bmi < 30) category = "زيادة وزن";
  result.textContent = `${bmi.toFixed(1)} — ${category}`;
});

document.querySelector("#calculateDose").addEventListener("click", () => {
  const dosePerKg = Number(document.querySelector("#dosePerKg").value);
  const weight = Number(document.querySelector("#doseWeight").value);
  const result = document.querySelector("#doseResult");
  if (dosePerKg < 0 || !weight) {
    result.textContent = "يرجى إدخال قيم صحيحة";
    return;
  }
  result.textContent = `${(dosePerKg * weight).toFixed(1)} ملجم`;
});

const timerModal = document.querySelector("#timerModal");
const timerText = document.querySelector("#timerText");
let remainingSeconds = 25 * 60;
let timerId = null;

function updateTimer() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  timerText.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

document.querySelector("#startStudyButton").addEventListener("click", () => {
  timerModal.hidden = false;
});
document.querySelector("#closeTimer").addEventListener("click", () => {
  timerModal.hidden = true;
});
document.querySelector("#toggleTimer").addEventListener("click", (event) => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    event.target.textContent = "استئناف";
    return;
  }
  event.target.textContent = "إيقاف مؤقت";
  timerId = setInterval(() => {
    remainingSeconds -= 1;
    updateTimer();
    if (remainingSeconds <= 0) {
      clearInterval(timerId);
      timerId = null;
      event.target.textContent = "بدء";
    }
  }, 1000);
});
document.querySelector("#resetTimer").addEventListener("click", () => {
  if (timerId) clearInterval(timerId);
  timerId = null;
  remainingSeconds = 25 * 60;
  updateTimer();
  document.querySelector("#toggleTimer").textContent = "بدء";
});

document.querySelectorAll(".task input").forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const completed = [...document.querySelectorAll(".task input")].filter((item) => item.checked).length;
    document.querySelector("#weekProgress").textContent = `${68 + completed * 4}%`;
    document.querySelector(".progress-fill").style.width = `${68 + completed * 4}%`;
  });
});
