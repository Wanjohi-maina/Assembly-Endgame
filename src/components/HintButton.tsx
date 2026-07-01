import type {JSX} from 'react'

type HintButtonProps = {
    hasUsedHint: boolean,
    isGameOver: boolean,
    revealHintLetter: () => void
}

export default function HintButton({
                                       hasUsedHint,
                                       isGameOver,
                                       revealHintLetter
                                   }:HintButtonProps):JSX.Element | null {
    if (isGameOver) {
        return null
    }

    return (
        <button
            className="hint"
            onClick={revealHintLetter}
            disabled={hasUsedHint}
        >
            {hasUsedHint ? "Hint used" : "Hint"}
        </button>
    )
}
