import axios from "axios";

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL;

export async function gameOver(sessionId: string, playerId: string, score:number) {
    const ACCEPT_FRIEND_INVITATION_URL = `${BACKEND_CORE_URL}/api/gameSession/finish`;

    const payload = {
        sessionId,
        playerId,
        score
    };

    return await axios.post(ACCEPT_FRIEND_INVITATION_URL, payload, {
        headers: {
            'Content-Type': 'application/json',
        },
    });
}
