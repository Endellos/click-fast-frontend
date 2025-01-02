// import React, { useState, useEffect, useRef } from 'react';
// import { Button, Typography, Container } from '@mui/material';
//
// const ClickFastComponent: React.FC = () => {
//     const [count, setCount] = useState(0);
//     const [timeLeft, setTimeLeft] = useState(10);
//     const [message, setMessage] = useState<string | null>(null);
//
//     const countRef = useRef(count);
//
//     useEffect(() => {
//         countRef.current = count;
//     }, [count]);
//
//     const handleClick = () => {
//         setCount(count + 1);
//     };
//
//     useEffect(() => {
//         setMessage(null);
//         setTimeLeft(10);
//
//         const timer = setInterval(() => {
//             setTimeLeft((prev) => {
//                 if (prev === 1) {
//                     clearInterval(timer);
//                     setMessage(`You clicked ${countRef.current} times!`);
//                     return 0;
//                 }
//                 return prev - 1;
//             });
//         }, 1000);
//
//         return () => clearInterval(timer);
//     }, []);
//
//     return (
//         <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 5 }}>
//             {message ? (
//                 <Typography variant="h4" gutterBottom sx={{ color: 'white' }}>
//                     {message}
//                 </Typography>
//             ) : (
//                 <>
//                     <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
//                         Time left: {timeLeft}s
//                     </Typography>
//
//                     <Typography variant="h4" gutterBottom sx={{ color: 'white' }}>
//                         Click fast
//                     </Typography>
//                     <Button
//                         variant="contained"
//                         color="primary"
//                         onClick={handleClick}
//                         sx={{ mt: 2, mb: 2 }}
//                         disabled={timeLeft === 0}
//                     >
//                         Click here
//                     </Button>
//
//                     <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
//                         Counter: {count}
//                     </Typography>
//                 </>
//             )}
//         </Container>
//     );
// };
//
// export default ClickFastComponent;



















import React, { useState, useEffect, useRef } from 'react';
import { Button, Typography, Container } from '@mui/material';
import WaitingForOpponentResult from "./WaitingForOpponentResult.tsx";

const ClickFastComponent: React.FC = () => {
    const [count, setCount] = useState(0);
    const [timeLeft, setTimeLeft] = useState(10);
    const [isFinished, setIsFinished] = useState(false);

    const countRef = useRef(count);

    useEffect(() => {
        countRef.current = count;
    }, [count]);

    const handleClick = () => {
        setCount(count + 1);
    };

    useEffect(() => {
        setTimeLeft(10);

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev === 1) {
                    clearInterval(timer);
                    setIsFinished(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    if (isFinished) {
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