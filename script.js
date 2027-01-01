
document.addEventListener("DOMContentLoaded", () => {

  // FARM DESIGNER

  const canvas = document.getElementById("canvas");
  const toolButtons = document.querySelectorAll("[data-item]");
  const clearButton = document.getElementById("clear");

  toolButtons.forEach(button => {
    button.addEventListener("click", () => {

      const item = button.dataset.item;

      const message = canvas.querySelector(".canvas-message");
      if (message) {
        message.remove();
      }

      const element = document.createElement("div");
      element.className = "design-item";
      element.textContent = item;

      canvas.appendChild(element);
    });
  });

  clearButton.addEventListener("click", () => {
    canvas.innerHTML = `
      <p class="canvas-message">
        Your farm design will appear here.<br>
        Select a tool to get started!
      </p>
    `;
  });


  // FARMTECH AI OFFLINE DEMO

  const chatForm = document.getElementById("chatForm");
  const questionInput = document.getElementById("question");
  const chat = document.getElementById("chat");

  const answers = [
    {
      keywords: ["wheat"],
      answer: "Wheat is a cereal crop. Its care depends on local climate, soil and crop variety."
    },
    {
      keywords: ["rice", "paddy"],
      answer: "Rice cultivation methods and water needs vary by region and farming system."
    },
    {
      keywords: ["soil"],
      answer: "Soil testing helps farmers understand soil pH and nutrient levels."
    },
    {
      keywords: ["water", "irrigation"],
      answer: "Irrigation planning depends on soil, crop stage, weather and water availability."
    },
    {
      keywords: ["pest", "insect"],
      answer: "Identify a pest correctly before choosing a treatment. Consult a local agricultural expert."
    },
    {
      keywords: ["cotton"],
      answer: "Cotton crop management depends on variety, region, soil and season."
    },
    {
      keywords: ["maize", "corn"],
      answer: "Maize needs vary according to variety, soil and growing conditions."
    }
  ];

  chatForm.addEventListener("submit", event => {
    event.preventDefault();

    const question = questionInput.value.trim();

    if (!question) return;

    const lowerQuestion = question.toLowerCase();

    const match = answers.find(item =>
      item.keywords.some(keyword =>
        lowerQuestion.includes(keyword)
      )
    );

    const response = match
      ? match.answer
      : "I can answer basic questions about wheat, rice, cotton, maize, soil, irrigation and pests.";

    chat.textContent =
      "You: " + question +
      "\n\nFarmTech AI: " + response;

    questionInput.value = "";
  });

});
