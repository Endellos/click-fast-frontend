import { useMutation } from "@tanstack/react-query";
import {gameOver} from "../services/gameOver.ts";

export const useGameOver = (sessionId: string | undefined, playerId: string | undefined, score:number) => {
    return useMutation({
        mutationFn: () => gameOver(sessionId || "", playerId || "", score),
        onSuccess: (data) => {
            console.log("Game over message sent successfully", data);
        },
        onError: (error: Error) => {
            console.error("Failed to send game over message:", error);
        },
    });
};
