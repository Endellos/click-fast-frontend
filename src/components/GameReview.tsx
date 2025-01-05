import React from 'react';
import { Container, Typography } from '@mui/material';
import { GameResult } from "../model/GameResult.ts";

const GameReview: React.FC<GameResult> = ({
                                              userName,
                                              userNameOpponent,
                                              amountOfClicks,
                                              amountOfClicksOpponent,
                                              didWin,
                                          }) => {
    return (
        <Container
            sx={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#121212',
                textAlign: 'center',
            }}
        >
            <Typography variant="h4" gutterBottom sx={{ color: 'white' }}>
                Game Over
            </Typography>
            <Typography variant="h6" sx={{ color: 'white', marginBottom: 2 }}>
                {didWin ? `${userName} won!` : `${userNameOpponent} won!`}
            </Typography>
            <Typography variant="h6" sx={{ color: 'white', marginBottom: 1 }}>
                Your Clicks: {amountOfClicks}
            </Typography>
            <Typography variant="h6" sx={{ color: 'white' }}>
                Opponent Clicks: {amountOfClicksOpponent}
            </Typography>
        </Container>
    );
};

export default GameReview;
