import {useState} from "react"
import {languages} from "./languages"
import {getRandomWord} from "./utils"

import ConfettiContainer from "./components/ConfettiContainer"
import Header from './components/Header'
import GameStatus from "./components/GameStatus";
import LanguageChips from "./components/LanguageChips";
import WordLetters from "./components/WordLetters";
import AriaLiveStatus from "./components/AriaLiveStatus";
import Keyboard from "./components/Keyboard";
import HintButton from "./components/HintButton";
import NewGameButton from "./components/NewGameButton";

export default function AssemblyEndgame() {
    // State values
    const [currentWord, setCurrentWord] = useState<string>(():string => getRandomWord())
    const [guessedLetters, setGuessedLetters] = useState<string[]>([])
    const [hasUsedHint, setHasUsedHint] = useState<boolean>(false)


    // Derived values
    const maxWrongGuesses:number = languages.length - 1
    const wrongGuessCount:number =
        guessedLetters.filter((letter:string):boolean => !currentWord.includes(letter)).length
    const numGuessesLeft:number = maxWrongGuesses - wrongGuessCount
    const isGameWon:boolean =
        currentWord.split("").every((letter:string):boolean => guessedLetters.includes(letter))
    const isGameLost:boolean = wrongGuessCount >= maxWrongGuesses
    const isGameOver:boolean = isGameWon || isGameLost
    const lastGuessedLetter:string = guessedLetters.length > 0 ? guessedLetters[guessedLetters.length - 1] : ""
    const isLastGuessIncorrect:boolean = Boolean(lastGuessedLetter) && !currentWord.includes(lastGuessedLetter)

    // Static values
    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    function addGuessedLetter(letter:string):void {
        setGuessedLetters((prevLetters:string[]):string[] =>
            prevLetters.includes(letter) ?
                prevLetters :
                [...prevLetters, letter]
        )
    }

    function revealHintLetter():void {
        if (hasUsedHint || isGameOver) {
            return
        }

        const unguessedLetters:string[] = [...new Set(currentWord.split(""))]
            .filter((letter:string):boolean => !guessedLetters.includes(letter))

        if (unguessedLetters.length === 0) {
            return
        }

        const randomIndex:number = Math.floor(Math.random() * unguessedLetters.length)
        const hintLetter:string = unguessedLetters[randomIndex]

        addGuessedLetter(hintLetter)
        setHasUsedHint(true)
    }

    function startNewGame():void {
        setCurrentWord(getRandomWord())
        setGuessedLetters([])
        setHasUsedHint(false)
    }

    return (
        <main>
            <ConfettiContainer isGameWon={isGameWon}/>
            <Header/>

            <GameStatus
                isGameWon={isGameWon}
                isGameLost={isGameLost}
                isGameOver={isGameOver}
                isLastGuessIncorrect={isLastGuessIncorrect}
                wrongGuessCount={wrongGuessCount}
            />

            <LanguageChips
                languages={languages}
                wrongGuessCount={wrongGuessCount}
            />

            <WordLetters
                currentWord={currentWord}
                guessedLetters={guessedLetters}
                isGameLost={isGameLost}
            />

            <AriaLiveStatus
                currentWord={currentWord}
                lastGuessedLetter={lastGuessedLetter}
                guessedLetters={guessedLetters}
                numGuessesLeft={numGuessesLeft}
            />

            <Keyboard
                alphabet={alphabet}
                guessedLetters={guessedLetters}
                currentWord={currentWord}
                isGameOver={isGameOver}
                addGuessedLetter={addGuessedLetter}
            />

            <HintButton
                hasUsedHint={hasUsedHint}
                isGameOver={isGameOver}
                revealHintLetter={revealHintLetter}
            />

            <NewGameButton
                isGameOver={isGameOver}
                startNewGame={startNewGame}
            />
        </main>
    )
}
