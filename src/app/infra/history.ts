import { MessageParam } from "@anthropic-ai/sdk/resources";

const history: MessageParam[] = [];

export const createConversationHistory = () => {

    const append = (message: MessageParam) => {
        history.push(message)
    }

    return { append, history }
}