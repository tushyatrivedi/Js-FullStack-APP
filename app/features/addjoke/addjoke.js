async function addJoke(question, answer, rating) {
  try {
    const response = await fetch("/japi/jokes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question, answer, rating }),
    });

    if (response.ok) {
      alert("Added joke successfully");
    } else {
      alert("Failed to add joke");
    }
  } catch (error) {
    console.log("Error");
  }
}

document
  .getElementById("add-joke-form")
  .addEventListener("submit", async (event) => {
    event.preventDefault();
    const question = document.getElementById("question");
    const answer = document.getElementById("answer");
    const rating = document.getElementById("rating");

    await addJoke(question.value, answer.value, rating.value);
  });
