// import React, { useState, useEffect, useRef, useContext } from 'react';
// import { Button, Typography, Container } from '@mui/material';
// import WaitingForOpponentResult from "./WaitingForOpponentResult.tsx";
// import { useGetSessionId } from "../hooks/useGetSessionId.ts";
// import SecurityContext from "../context/SecurityContext.ts";
// import {useGameOver} from "../hooks/useGameOver.ts";
//
// const ClickFastComponent: React.FC = () => {
//     const [count, setCount] = useState(0);
//     const [timeLeft, setTimeLeft] = useState(10);
//     const [isFinished, setIsFinished] = useState(false);
//     const { loggedInUser } = useContext(SecurityContext);
//
//     const { sessionId, isError, isLoading } = useGetSessionId(loggedInUser?.userId);
//
//     const countRef = useRef(count);
//
//     const { mutate: sendGameOverMessage } = useGameOver(sessionId, loggedInUser?.userId, count);
//
//     useEffect(() => {
//         countRef.current = count;
//     }, [count]);
//
//     useEffect(() => {
//         setTimeLeft(10);
//
//         const timer = setInterval(() => {
//             setTimeLeft((prev) => {
//                 if (prev === 1) {
//                     clearInterval(timer);
//                     setIsFinished(true);
//                     return 0;
//                 }
//                 return prev - 1;
//             });
//         }, 1000);
//
//         return () => clearInterval(timer);
//     }, []);
//
//     useEffect(() => {
//         if (isFinished) {
//             if (sessionId && loggedInUser?.userId) {
//                 sendGameOverMessage();
//             }
//         }
//     }, [isFinished, sendGameOverMessage, sessionId, loggedInUser?.userId]);
//
//     if (isError) {
//         return (
//             <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
//                 No session
//             </Typography>
//         );
//     }
//
//     if (isLoading) {
//         return (
//             <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
//                 Looking for your session...
//             </Typography>
//         );
//     }
//
//     const handleClick = () => {
//         setCount(count + 1);
//     };
//
//     if (isFinished) {
//         return <WaitingForOpponentResult count={countRef.current} />;
//     }
//
//     return (
//         <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 5 }}>
//             <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
//                 Time left: {timeLeft}s
//             </Typography>
//
//             <Typography variant="h4" gutterBottom sx={{ color: 'white' }}>
//                 Click fast
//             </Typography>
//             <Button
//                 variant="contained"
//                 color="primary"
//                 onClick={handleClick}
//                 sx={{ mt: 2, mb: 2 }}
//                 disabled={timeLeft === 0}
//             >
//                 Click here
//             </Button>
//
//             <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
//                 Counter: {count}
//             </Typography>
//         </Container>
//     );
// };
//
// export default ClickFastComponent;

















import React, { useState, useEffect, useRef, useContext } from 'react';
import { Button, Typography, Container } from '@mui/material';
import WaitingForOpponentResult from "./WaitingForOpponentResult.tsx";
import { useGetSessionId } from "../hooks/useGetSessionId.ts";
import SecurityContext from "../context/SecurityContext.ts";
import { useGameOver } from "../hooks/useGameOver.ts";
import useGameOverReview from "../hooks/useGameOverReview.ts";
import { useClickFast } from "../context/ClickFastContext";
import GameReview from "./GameReview.tsx";

const ClickFastComponent: React.FC = () => {
    const [count, setCount] = useState(0);
    const [timeLeft, setTimeLeft] = useState(10);
    const [isFinished, setIsFinished] = useState(false);
    const { loggedInUser } = useContext(SecurityContext);
    const { client, isConnected } = useClickFast();

    const { sessionId, isError, isLoading } = useGetSessionId(loggedInUser?.userId);

    const countRef = useRef(count);

    const { mutate: sendGameOverMessage } = useGameOver(sessionId, loggedInUser?.userId, countRef.current);

    const gameResult = useGameOverReview(client, isConnected);

    useEffect(() => {
        countRef.current = count;
    }, [count]);

    useEffect(() => {
        setTimeLeft(10);

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev === 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (timeLeft === 0 && !isFinished) {
            setIsFinished(true);

            // Trigger the game-over message
            if (sessionId && loggedInUser?.userId) {
                sendGameOverMessage();
            }
        }
    }, [timeLeft, isFinished, sendGameOverMessage, sessionId, loggedInUser?.userId]);

    if (isError) {
        return (
            <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
                No session
            </Typography>
        );
    }

    if (isLoading) {
        return (
            <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
                Looking for your session...
            </Typography>
        );
    }

    const handleClick = () => {
        setCount(count + 1);
    };

    if (isFinished) {
        if (gameResult) {
            return (
                <GameReview
                    userName={gameResult.userName}
                    userNameOpponent={gameResult.userNameOpponent}
                    amountOfClicks={gameResult.amountOfClicks}
                    amountOfClicksOpponent={gameResult.amountOfClicksOpponent}
                    didWin={gameResult.didWin}
                />
            );
        }

        return <WaitingForOpponentResult count={countRef.current} />;
    }

    return (
        <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 5 }}>
            <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
                Time left: {timeLeft}s
            </Typography>

            <Typography variant="h4" gutterBottom sx={{ color: 'white' }}>
                Click fast
            </Typography>
            <Button
                variant="contained"
                color="primary"
                onClick={handleClick}
                sx={{ mt: 2, mb: 2 }}
                disabled={timeLeft === 0}
            >
                Click here
            </Button>

            <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
                Counter: {count}
            </Typography>
        </Container>
    );
};

export default ClickFastComponent;
