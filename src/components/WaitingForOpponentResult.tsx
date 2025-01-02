import React from 'react';
import { Typography, Container } from '@mui/material';

const WaitingForOpponentResult: React.FC<{ count: number }> = ({ count }) => {
    return (
        <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 5 }}>
            <Typography variant="h4" gutterBottom sx={{ color: 'white' }}>
                You clicked {count} times!
            </Typography>
            <Typography variant="h6" color="textSecondary" sx={{ color: 'white' }}>
                Waiting for your opponent to finish...
            </Typography>
        </Container>
    );
};

export default WaitingForOpponentResult;