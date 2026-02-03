import React, { createContext, useContext, useState } from "react";

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleChat = () => setIsOpen((prev) => !prev);
    const closeChat = () => setIsOpen(false);
    const openChat = () => setIsOpen(true);

    return (
        <ChatContext.Provider value={{ isOpen, toggleChat, closeChat, openChat }}>
            {children}
        </ChatContext.Provider>
    );
};
