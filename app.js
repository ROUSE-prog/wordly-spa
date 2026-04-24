const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const results = document.getElementById("results");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const word = input.value.trim();

  if (!word) {
    showError("Please enter a word.");
    return;
  }

  fetchWord(word);
});

async function fetchWord(word) {
  try {
    results.innerHTML = "Loading...";

    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

    if (!res.ok) {
      throw new Error("Word not found");
    }

    const data = await res.json();
    displayWord(data[0]);

  } catch (err) {
    showError(err.message);
  }
}

function displayWord(data) {
  const word = data.word;
  const phonetic = data.phonetic || "N/A";

  const meanings = data.meanings.map(m => `
    <p><strong>${m.partOfSpeech}</strong>: ${m.definitions[0].definition}</p>
  `).join("");

  const synonyms = data.meanings
    .flatMap(m => m.synonyms)
    .slice(0, 5)
    .join(", ") || "None";

  const audio = data.phonetics.find(p => p.audio)?.audio;

  results.innerHTML = `
    <h2>${word}</h2>
    <p><em>${phonetic}</em></p>

    ${audio ? `<audio controls src="${audio}"></audio>` : ""}

    <h3>Definitions</h3>
    ${meanings}

    <h3>Synonyms</h3>
    <p>${synonyms}</p>
  `;
}

function showError(message) {
  results.innerHTML = `<p style="color:red;">${message}</p>`;
}