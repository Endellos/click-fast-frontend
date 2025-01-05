import React from 'react';
import { Typography, Container } from '@mui/material';

const WaitingForOpponentResult: React.FC<{ count: number }> = ({ count }) => {
    return (
        <Container
            sx={{
                width: '100%',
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
                You clicked {count} times!
            </Typography>
            <Typography variant="h6" sx={{ color: 'white', marginTop: 2 }}>
                Waiting for your opponent to finish...
            </Typography>
        </Container>
    );
};

export default WaitingForOpponentResult;
