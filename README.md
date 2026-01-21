# Dictionary Single-Page App

A simple, accessible web-based dictionary app that allows users to search for words and view definitions, pronunciations, synonyms, antonyms, and audio playback.

## Features

- **Search Functionality**: Enter a word to fetch and display its details.
- **Pronunciations**: View phonetic transcriptions and play audio (if available).
- **Definitions**: Organized by part of speech with examples.
- **Synonyms & Antonyms**: Listed where available, with graceful fallbacks.
- **Accessibility**: ARIA labels, keyboard support, and screen reader friendly.
- **Responsive Design**: Works on desktop and mobile with animations.

## Usage

1. Open `index.html` in a modern web browser or serve via a local server (e.g., `python -m http.server 8000`).
2. Enter a word in the search bar and press Enter or click "Search".
3. View results: pronunciations, definitions, synonyms/antonyms.
4. Click "Play" for audio pronunciation.

### Examples
- Search "hello": Shows definitions, synonyms, and audio.
- Search "apple": Demonstrates fallbacks for missing synonyms/antonyms.

## Technologies

- **HTML**: Semantic structure with accessibility attributes.
- **CSS**: Styled with gradients, animations, and responsive layout.
- **JavaScript**: Fetches from Free Dictionary API, parses JSON, updates DOM.

## API

- **Source**: [Free Dictionary API](https://api.dictionaryapi.dev/)
- **Endpoint**: `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
- **Data Structure**: Returns JSON with `word`, `phonetics`, `meanings` (definitions, synonyms, antonyms).
- **Rate Limits**: None; free and community-maintained.

## Development

### Prerequisites
- Modern web browser with JavaScript enabled.
- Internet connection for API access.

### Setup
1. Clone or download the repository.
2. Open `index.html` in a browser or run a local server.

### Testing
- Valid words: Ensure all sections display.
- Missing data: Check fallback messages.
- Invalid/empty: Verify error handling.

### Regular Updates
- Review API for changes (e.g., new fields).
- Update JavaScript for modern practices (e.g., async/await).
- Refresh CSS for latest browser support.
- Schedule quarterly reviews for relevance.

## Troubleshooting

- **No results**: Check spelling or internet connection.
- **Audio not playing**: Ensure browser allows media; try HTTPS.
- **Errors**: Open browser console for details.

## Version Control

This project uses Git for version control. Key commits track feature additions and bug fixes. To contribute:
1. Fork the repo.
2. Create a feature branch.
3. Make changes and test.
4. Submit a pull request.

## License

This project is open-source. Refer to the API's license for data usage.
