export type ConversationMessage = {
    role: 'user' | 'assistant'
    content: string | {type: string, text: string}[]
}

export type Conversation = ConversationMessage[]

export type Product = {
    article_id: number
    product_code: number
    name: string
    type: string
    color: string
}
