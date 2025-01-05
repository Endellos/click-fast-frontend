import { useContext, useEffect, useState } from "react";
import { IMessage } from "@stomp/stompjs";
import SecurityContext from "../context/SecurityContext.ts";
import { GameResult } from "../model/GameResult.ts";

/* eslint-disable @typescript-eslint/no-explicit-any */
const useGameOverReview = (client: any, isConnected: boolean) => {
    const { loggedInUser } = useContext(SecurityContext);
    const [gameResult, setGameResult] = useState<GameResult | null>(null);

    useEffect(() => {
        if (isConnected && client && loggedInUser?.userId) {
            client.subscribe(`/player/${loggedInUser.userId}/gameOver`, (message: IMessage) => {
                const result: GameResult = JSON.parse(message.body);
                setGameResult(result);
            });
        }
    }, [isConnected, client, loggedInUser?.userId]);

    return gameResult;
};

export default useGameOverReview;
