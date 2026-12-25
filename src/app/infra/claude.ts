 import Anthropic from '@anthropic-ai/sdk';
import { Conversation } from '../domain/types';
import { MessageParam } from '@anthropic-ai/sdk/resources';
import { createConversationHistory } from './history';

export const createClaudeController = () => {

    const client = new Anthropic({
        apiKey: process.env['ANTHROPIC_API_KEY'],
    });

    const sendMessage = async (input: string) => {
        const history = createConversationHistory()
        console.log("History: ", history.history)

        // const messageHistory = conversation.map((c) => {role: c.role, content: c.content.})
        const message = await client.messages.create({
            max_tokens: 1024,
            messages: history.history.concat([{ role: 'user', content: input}]),
            model: 'claude-haiku-5-5',
        });

        history.append({role: 'user', content: [{type: 'text', text: input}]})
        history.append({role: 'assistant', content: message.content})
        console.log(message);

        const stopReason = message.stop_reason;
        if (stopReason === 'end_turn') {
            if (!message.content) {
                return
            }

            let response: string = 'NO RESPONSE'
            for (const content of message.content) {
                switch (content.type) {
                    case "text":
                        response = content.text
                    case "thinking":
                        continue
                    default:
                        return `UNKNOWN CONTENT BLOCK TYPE: ${content.type}`
                }
            }

            return response
        }
        else {
            return `Unexpected stop reason: ${stopReason}`
        }
    }

    return {
        sendMessage
    }
}