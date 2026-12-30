 import Anthropic from '@anthropic-ai/sdk';
import { Message, MessageParam } from '@anthropic-ai/sdk/resources';
import { createConversationHistory } from './history';
import { createProductRepository, ProductByArticleIdInput, ProductFilters } from './productRepository';
import { createToolRegistry } from './tools';

export const createClaudeController = () => {
    const history = createConversationHistory()
    const productsRepository = createProductRepository()
    const tools = createToolRegistry(productsRepository)

    const client = new Anthropic({
        apiKey: process.env['ANTHROPIC_API_KEY'],
    });

    const createMessage = (messages: MessageParam[]) => client.messages.create({
        max_tokens: 1024,
        model: 'claude-haiku-5-5',
        tools: [tools.getProductByArticleId.schema, tools.searchProducts.schema],
        messages,
    });

    const executeToolCalls = (message: Message) => message.content
        .filter((block) => block.type === 'tool_use')
        .map((block) => {
            const result = block.name === 'getProductByArticleId'
                ? tools.getProductByArticleId.execute(block.input as ProductByArticleIdInput)
                : tools.searchProducts.execute(block.input as ProductFilters);
            return {
                type: 'tool_result' as const,
                tool_use_id: block.id,
                content: JSON.stringify(result ?? null),
            };
        });

    const runToolLoop = async (firstMessage: Message): Promise<Message> => {
        let message = firstMessage;

        while (message.stop_reason === 'tool_use') {
            // Append the assistant's tool_use message BEFORE the results,
            // so the next request has a valid conversation shape.
            history.append({ role: 'assistant', content: message.content });
            history.append({ role: 'user', content: executeToolCalls(message) });

            message = await createMessage(history.messages);
        }

        return message;
    };

    const extractText = (message: Message): string => {
        const texts = message.content
            .filter((block) => block.type === 'text')
            .map((block) => block.text);
        return texts.length > 0 ? texts.join('\n') : 'NO RESPONSE';
    };


    const sendMessage = async (input: string) => {
        history.append({ role: 'user', content: input });

        const firstMessage = await createMessage(history.messages);
        const finalMessage = await runToolLoop(firstMessage);

        history.append({ role: 'assistant', content: finalMessage.content });

        if (finalMessage.stop_reason === 'end_turn') {
            return extractText(finalMessage);
        }
        return `Unexpected stop reason: ${finalMessage.stop_reason}`;
    };

    return { sendMessage };
}