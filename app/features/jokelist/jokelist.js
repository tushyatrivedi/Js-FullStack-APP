function displayJokes() {
  fetch("/japi/jokes")
    .then((response) => response.json())
    .then((data) => {
      const jokeList = document.getElementById("joke-list");
      jokeList.innerHTML = "";
      data.forEach((joke) => {
        const listItem = document.createElement("li");
        listItem.className = "list-group-item";
        listItem.innerHTML = `
            <strong>Question</strong>${joke.question} <br>
            <strong>Answer</strong>${joke.answer} <br>
            <strong>Rating</strong>${joke.rating} <br>
            <button class="btn btn-sm btn-primary" onclick="editJoke(${joke.id})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteJoke(${joke.id})">Delete</button>
            `;
        jokeList.appendChild(listItem);
      });
    })
    .catch((error) => console.log(error));
}

function editJoke(id) {
  const ques = prompt("Enter new question...");
  const ans = prompt("Enter new answer...");
  const rate = prompt("Enter new rating...");

  const joke = {
    question: ques,
    answer: ans,
    rating: rate,
  };

  fetch(`/japi/jokes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(joke),
  })
    .then((response) => response.text())
    .then((data) => {
      alert(data);
      displayJokes();
    })
    .catch((error) => console.log(error));
}

function deleteJoke(id) {
  if (confirm("Are you sure you want to delete this joke?")) {
    fetch(`/japi/jokes/${id}`, { method: "DELETE" })
      .then((response) => response.text())
      .then((data) => {
        alert(data);
        displayJokes();
      })
      .catch((error) => console.log(error));
  }
}

displayJokes();
