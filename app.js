const questions = [
  {
    text: "Which tag is a heading?",
    choices: ["h1", "p", "div"],
    answer: 0
  },
  {
    text: "Which language styles a page?",
    choices: ["CSS", "SQL", "C++"],
    answer: 0
  },
  {
    text: "How many days in a week?",
    choices: ["5", "7", "9"],
    answer: 1
  }
];

let index = 0;
let score = 0;
let answered = false;

function render() {
  const question = questions[index];

  document.getElementById("question").textContent =
    question.text;

  document.getElementById("feedback").textContent = "";

  const answers = document.getElementById("answers");
  answers.replaceChildren();

  answered = false;

  question.choices.forEach((choice, i) => {
    const button = document.createElement("button");

    button.textContent = choice;

    button.onclick = () => {
      if (answered) return;

      answered = true;

      if (i === question.answer) {
        score++;
        document.getElementById("feedback").textContent =
          "Correct answer!";
      } else {
        document.getElementById("feedback").textContent =
          "Incorrect answer!";
      }

      document.querySelectorAll("#answers button")
        .forEach(btn => btn.disabled = true);

      document.getElementById("next").disabled = false;
    };

    answers.append(button);
  });

  document.getElementById("next").disabled = true;
  document.getElementById("next").textContent =
    index === questions.length - 1 ? "Show Score" : "Next";

  document.getElementById("score").textContent = "";
}

document.getElementById("next").onclick = () => {
  if (!answered) return;

  index++;

  if (index === questions.length) {
    document.getElementById("question").textContent =
      "Quiz Completed!";

    document.getElementById("answers").replaceChildren();

    document.getElementById("feedback").textContent = "";

    document.getElementById("next").style.display = "none";

    document.getElementById("score").textContent =
      `Your Score: ${score} out of 3`;
  } else {
    render();
  }
};

render();