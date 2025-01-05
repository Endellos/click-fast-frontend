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
        <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 5 }}>
            <Typography variant="h4" gutterBottom sx={{ color: 'white' }}>
                Game Over
            </Typography>
            <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
                {didWin ? `${userName} won!` : `${userNameOpponent} won!`}
            </Typography>
            <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
                Your Clicks: {amountOfClicks}
            </Typography>
            <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
                Opponent Clicks: {amountOfClicksOpponent}
            </Typography>
        </Container>
    );
};

export default GameReview;
