export type ConversationMessage = {
    role: 'user' | 'assistant'
    content: string | {type: string, text: string}[]
}

export type Conversation = ConversationMessage[]