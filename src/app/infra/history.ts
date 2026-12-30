import { MessageParam } from "@anthropic-ai/sdk/resources";

export const createConversationHistory = () => {
    const messages: MessageParam[] = [];

    const append = (message: MessageParam) => {
        messages.push(message);
    };

    const clear = () => {
        messages.length = 0;
    };

    return { append, clear, messages };
};