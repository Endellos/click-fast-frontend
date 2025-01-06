import axios from 'axios';
const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL;

export const getSessionId = async (playerId: string): Promise<string> => {
    const response = await axios.get(`${BACKEND_URL}/api/gameSession`, {
        params: { playerId }
    });
    return response.data;
};
