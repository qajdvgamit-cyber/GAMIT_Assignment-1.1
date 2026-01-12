# Interactive Pokédex — Assignment

This is an interactive Pokédex (HTML/CSS/JavaScript) demonstrating functions and events.

How to run (locally):
1. Open `index.html` in your browser. For best results, serve via a small local server:
   - `python -m http.server 8000` then open `http://localhost:8000/index.html`

Features:
- List of Gen I Pokémon (1–151)
- Click to open details, Prev/Next, Type Effectiveness, search and filters
- Lazy-loads abilities and flavor text from PokeAPI when a Pokémon is selected

Notes:
- The app fetches data from https://pokeapi.co — internet connection required for descriptions/abilities.
- If you deploy to GitHub Pages, the site will be served over HTTPS and fetches should work normally.
