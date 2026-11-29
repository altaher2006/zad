// =============================
// ZAD | Application JavaScript
// Designed & Founded by ALT
// =============================

const fieldData = {
  programming: {
    title: "البرمجة",
    icon: "💻",
    items: [
      "مقدمة البرمجة",
      "لغات البرمجة",
      "أساسيات Python",
      "Java",
      "Kotlin",
      "SQL"
    ]
  },

  english: {
    title: "اللغة الإنجليزية",
    icon: "🇬🇧",
    items: [
      "المفردات",
      "القواعد",
      "المحادثة",
      "الاستماع",
      "النطق",
      "مصطلحات نظم المعلومات"
    ]
  },

  islamic: {
    title: "التعليم الإسلامي",
    icon: "🕌",
    items: [
      "القرآن الكريم",
      "التفسير",
      "العقيدة",
      "الحديث",
      "الفقه",
      "السيرة النبوية"
    ]
  },

  university: {
    title: "المقررات الجامعية",
    icon: "🎓",
    items: [
      "مقرراتي",
      "المحاضرات",
      "ملفات الدكاترة",
      "الواجبات",
      "الامتحانات",
      "الجدول الدراسي"
    ]
  }
};

// =============================
// Page Navigation
// =============================

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const targetPage = document.getElementById(pageId);

  if (targetPage) {
    targetPage.classList.add("active");
  }

  document.querySelectorAll(".nav button").forEach(button => {
    button.classList.remove("active");
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// =============================
// Open Educational Fields
// =============================

function openField(fieldId) {
  const field = fieldData[fieldId];

  if (!field) return;

  const titleElement = document.getElementById("detailTitle");
  const contentElement = document.getElementById("detailContent");

  if (titleElement) {
    titleElement.textContent = field.icon + " " + field.title;
  }

  if (contentElement) {
    contentElement.innerHTML = "";

    field.items.forEach(item => {
      const button = document.createElement("button");

      button.textContent = "📚 " + item;

      button.onclick = function () {
        openLesson(item, field.title);
      };

      contentElement.appendChild(button);
    });
  }

  showPage("detail");
}

// =============================
// Lessons
// =============================

function openLesson(lessonName, fieldName) {
  alert(
    "📚 " + lessonName +
    "\n\nالمجال: " + fieldName +
    "\n\nسيتم إضافة محتوى الدرس قريباً بإذن الله ❤️"
  );
}

// =============================
// User Name
// =============================

function changeName() {
  const newName = prompt("أدخل اسمك:");

  if (newName && newName.trim() !== "") {
    localStorage.setItem("zadUserName", newName.trim());
    updateUserName();
  }
}

function updateUserName() {
  const savedName = localStorage.getItem("zadUserName");

  const nameElement = document.getElementById("userName");

  if (nameElement && savedName) {
    nameElement.textContent = savedName;
  }
}

// =============================
// About ZAD
// =============================

function showAbout() {
  alert(
    "زاد | ZAD 📚" +
    "\n\nزادك في العلم، زادك في الحياة" +
    "\n\nمنصة تعليمية تهدف إلى تطوير المعرفة والمهارات." +
    "\n\nDesigned & Founded by ALT ❤️"
  );
}

// =============================
// Application Start
// =============================

document.addEventListener("DOMContentLoaded", function () {
  updateUserName();

  console.log("ZAD App Loaded Successfully 🚀");
});
