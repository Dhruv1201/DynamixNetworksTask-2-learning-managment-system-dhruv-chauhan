// Dummy users for login
const users = [
  { username: "student", password: "1234", role: "student" },
  { username: "admin", password: "1234", role: "admin" }
];

// Handle login
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      const user = users.find(u => u.username === username && u.password === password);
      if (user) {
        alert(`Welcome ${user.role}!`);
        window.location.href = "dashboard.html";
      } else {
        alert("Invalid credentials");
      }
    });
  }
});

// Courses
const courses = ["HTML Basics", "CSS Fundamentals", "JavaScript 101", "React Starter"];
const courseList = document.getElementById("courseList");
if (courseList) {
  courses.forEach(c => {
    const li = document.createElement("li");
    li.textContent = c + " (Enroll)";
    li.style.cursor = "pointer";
    li.onclick = () => alert(`Enrolled in ${c}`);
    courseList.appendChild(li);
  });
}

// Profile info
const profileInfo = document.getElementById("profileInfo");
if (profileInfo) {
  profileInfo.innerHTML = `
    <p><strong>Name:</strong> Dhruv Chauhan</p>
    <p><strong>Role:</strong> Student</p>
    <p><strong>Progress:</strong> 40%</p>
  `;
}

// Quiz
const quizContainer = document.getElementById("quizContainer");
if (quizContainer) {
  const questions = [
    { q: "HTML stands for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language"], answer: 0 },
    { q: "CSS is used for?", options: ["Styling", "Database"], answer: 0 }
  ];

  questions.forEach((ques, i) => {
    const div = document.createElement("div");
    div.innerHTML = `<p>${ques.q}</p>` + ques.options.map((opt, j) =>
      `<label><input type="radio" name="q${i}" value="${j}">${opt}</label><br>`
    ).join("");
    quizContainer.appendChild(div);
  });
}

function submitQuiz() {
  let score = 0;
  const questions = document.querySelectorAll("#quizContainer div");
  questions.forEach((div, i) => {
    const selected = div.querySelector("input:checked");
    if (selected && parseInt(selected.value) === i) score++;
  });
  document.getElementById("result").textContent = `Your Score: ${score}/${questions.length}`;
}