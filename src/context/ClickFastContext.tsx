import { createContext, useContext, ReactNode } from "react";
import { useStompClient } from "../hooks/useStompClient.ts";

/* eslint-disable @typescript-eslint/no-explicit-any */
interface ClickFastContextProps {
    client: any;
    isConnected: boolean;
}

const ClickFastContext = createContext<ClickFastContextProps | undefined>(undefined);

export const ClickFastProvider = ({ children }: { children: ReactNode }) => {
    const brokerURL = "wss://clickfast-web-app.azurewebsites.net/ws";
    const { client, isConnected } = useStompClient(brokerURL);

    return (
        <ClickFastContext.Provider value={{ client, isConnected }}>
            {children}
        </ClickFastContext.Provider>
    );
};

export const useClickFast = (): ClickFastContextProps => {
    const context = useContext(ClickFastContext);
    if (!context) {
        throw new Error("useClickFast must be used within a ClickFastProvider");
    }
    return context;
};
