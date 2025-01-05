import { getSessionId } from "../services/getSessionId.ts";
import { useQuery } from "@tanstack/react-query";

export const useGetSessionId = (playerId: string | undefined) => {
    const {data, isError, isLoading} = useQuery({
        queryKey: ['session-id', playerId],
        queryFn: () => getSessionId(playerId || ""),
    });

    return { sessionId: data, isError, isLoading };
};
