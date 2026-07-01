# Assembly: Endgame

Assembly: Endgame is a word-guessing game built with React, TypeScript, and Vite.

The player guesses letters to reveal a hidden word. Each wrong guess removes one programming language from the stack. The goal is to guess the word before only Assembly remains.

## Features

- Random word selection for each new game
- On-screen keyboard for letter guesses
- Correct and incorrect guess styling
- Programming language chips that track wrong guesses
- Farewell messages when a language is lost
- One-use hint button that reveals an unguessed letter
- Win and loss game states
- Confetti when the player wins
- Screen-reader status updates with `aria-live`
- New game button after the game ends

## How the Game Works

The game starts with a hidden word and an empty list of guessed letters.

The player wins when every letter in the current word has been guessed

The player loses when the number of wrong guesses reaches the maximum allowed wrong guesses:

The number of guesses left is calculated from the maximum wrong guesses minus the current wrong guess count:


## Tech Stack

- React
- TypeScript
- Vite
- CSS
- clsx
- react-confetti

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## Project Structure

```txt
src/
  App.tsx
  languages.ts
  utils.ts
  words.ts
  components/
    AriaLiveStatus.tsx
    ConfettiContainer.tsx
    GameStatus.tsx
    Header.tsx
    HintButton.tsx
    Keyboard.tsx
    LanguageChips.tsx
    NewGameButton.tsx
    WordLetters.tsx
```

## Main Components

`App.tsx` holds the main game state and derived game values.

`Keyboard.tsx` renders the clickable alphabet buttons and marks correct or wrong guesses.

`WordLetters.tsx` displays the hidden word, revealed letters, and missed letters after a loss.

`LanguageChips.tsx` displays the programming language chips and marks languages as lost.

`GameStatus.tsx` shows farewell, win, and loss messages.

`HintButton.tsx` lets the player reveal one unguessed letter per game.

`AriaLiveStatus.tsx` provides screen-reader updates for guesses and the current word state.

## Future Ideas

- Add physical keyboard support
- Add difficulty levels
- Track wins and losses
- Split words into categories
