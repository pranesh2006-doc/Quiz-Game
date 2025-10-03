const questions = [
  { q: "What is 5 + 3?",
   options: ["6", "7", "8", "9"],
    correct: "8" },
  { q: "Which language runs in the browser?",
   options: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript" },
  { q: "Which is the largest planet?",
     options: ["Earth", "Jupiter", "Mars", "Venus"],
      correct: "Jupiter" },
  { q: "HTML stands for?",
     options: ["Hyperlinks", "HyperText Markup Language", "Home Tool Markup", "HighText Machine Language"],
      correct: "HyperText Markup Language" },
  { q: "Which symbol is used for comments in JS?", 
    options: ["//", "/* */", "#", "<!--"], 
    correct: "//" }
];

let student = {};
let selectedQuestions = [];

function register() {
  try {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = parseInt(document.getElementById("age").value);

    if (!name || !email || isNaN(age)) throw " All fields are required!";
    if (age < 12) throw " Age must be at least 12 to participate.";

    student = { name, email, age };
    document.getElementById("registration").style.display = "none";
    document.getElementById("quizSection").style.display = "block";

  
let shuffled = questions.sort(() => Math.random() - 0.5);


 selectedQuestions = shuffled.slice(0, 3);


    let quizForm = document.getElementById("quizForm");
    quizForm.innerHTML = "";
    selectedQuestions.forEach((q, i) => {
      quizForm.innerHTML += `<div class="card"><b>Q${i+1}: ${q.q}</b><br>` +
        q.options.map(opt => `<label>.  
          <input type="radio" name="q${i}" value="${opt}"> ${opt}
          </label>
          <br>`).join("") +
        `</div>`;
    });

  } catch (error) {
    document.getElementById("regError").innerText = error;
  }
}

function submitQuiz() {
  document.getElementById("quizMsg").innerText = "Calculating result...";
  new Promise((resolve) => {
    setTimeout(() => {
      let score = 0;
      selectedQuestions.forEach((q, i) => {
        let ans = document.querySelector(`input[name="q${i}"]:checked`);
        if (ans && ans.value === q.correct) score++;
      });

      let percentage = (score / selectedQuestions.length) * 100;
      let grade;
      if (percentage >= 80) grade = "A";
      else if (percentage >= 60) grade = "B";
      else if (percentage >= 40) grade = "C";
      else grade = "D";

      let result = {
        totalMarks: score,
        percentage: percentage.toFixed(2) + "%",
        grade: grade,
        timestamp: new Date().toLocaleString()
      };

      student.result = result;

      document.getElementById("quizSection").style.display = "none";
      document.getElementById("resultSection").style.display = "block";
      document.getElementById("resultCard").innerHTML =
        `Name: ${student.name}<br>Email: ${student.email}<br>Age: ${student.age}<br>` +
        `Marks: ${score}/${selectedQuestions.length}<br>` +
        `Percentage: ${result.percentage}<br>Grade: ${result.grade}<br>` +
        `Time: ${result.timestamp}`;

      document.getElementById("jsonOutput").textContent = JSON.stringify(student, null, 2);
      

      resolve();
    }, 2500); 
  });
}
