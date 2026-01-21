const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const results = document.getElementById('results');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const word = input.value.trim();
    if (!word) return;

    // Clear previous results and show loading
    results.innerHTML = '<div class="loading" role="status" aria-live="assertive">Loading...</div>';
    results.style.opacity = '1';

    try {
        const data = await fetchWordData(word);
        displayResults(data);
    } catch (error) {
        results.innerHTML = `<div class="error" role="alert">${error.message}</div>`;
    }
});

async function fetchWordData(word) {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error('Word not found. Please check the spelling.');
        } else {
            throw new Error('An error occurred while fetching data.');
        }
    }
    const data = await response.json();
    if (!data || data.length === 0) {
        throw new Error('No data available for this word.');
    }
    return data[0];
}

function displayResults(data) {
    const phoneticsHtml = data.phonetics && data.phonetics.length > 0 ? data.phonetics.map(phonetic => `
        <div class="phonetic">
            <span class="phonetic-text">${phonetic.text || 'N/A'}</span>
            ${phonetic.audio ? `<button class="audio-btn" onclick="playAudio('${phonetic.audio}')" aria-label="Play pronunciation audio">Play</button>` : ''}
        </div>
    `).join('') : '<div class="no-data">No pronunciation available.</div>';

    const meaningsHtml = data.meanings.map(meaning => `
        <div class="meaning">
            <div class="part-of-speech">${meaning.partOfSpeech}</div>
            ${meaning.definitions.map(def => `
                <div class="definition">
                    <p>${def.definition}</p>
                    ${def.example ? `<div class="example">Example: ${def.example}</div>` : ''}
                </div>
            `).join('')}
            ${meaning.synonyms && meaning.synonyms.length > 0 ? `<div class="synonyms">${meaning.synonyms.join(', ')}</div>` : '<div class="no-data">No synonyms available.</div>'}
            ${meaning.antonyms && meaning.antonyms.length > 0 ? `<div class="antonyms">${meaning.antonyms.join(', ')}</div>` : '<div class="no-data">No antonyms available.</div>'}
        </div>
    `).join('');

    results.innerHTML = `
        <h2 id="word">${data.word}</h2>
        <div id="phonetics">${phoneticsHtml}</div>
        <div id="meanings">${meaningsHtml}</div>
    `;
}

function playAudio(url) {
    const audio = new Audio(url);
    audio.play().catch(e => {
        alert('Unable to play audio. Please check your browser settings.');
    });
}

// Add keyboard support
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        form.dispatchEvent(new Event('submit'));
    }
});